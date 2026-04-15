// CustomReporter.js
const fs = require("fs");
const xmlbuilder = require("xmlbuilder");

class CustomReporter {
  constructor() {
    this.results = [];
    this.startTime = 0;
    this.testAttempts = new Map(); // Track attempts per test
  }

  onBegin(config, suite) {
    this.startTime = Date.now();
  }

  extractCaseIds(title) {
    try {
      const trimmed = title.trim();
      if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
        return JSON.parse(trimmed.replace(/'/g, '"'));
      }
      return [title];
    } catch {
      return [title];
    }
  }

  async onTestEnd(test, result) {
    const caseIds = this.extractCaseIds(test.title);

    for (const caseId of caseIds) {
      const testKey = `${test.parent?.title || ""}-${caseId}`;

      if (!this.testAttempts.has(testKey)) {
        this.testAttempts.set(testKey, []);
      }

      const testInfo = {
        name: caseId,
        status: result.status,
        duration: result.duration,
        error: result.error ? result.error.message : null,
        classname: test.parent?.title || "",
        timestamp: new Date().toISOString(),
        screenshotBase64: this.getScreenshot(result),
        tags: test.tags || [],
      };

      this.testAttempts.get(testKey).push(testInfo);
    }
  }

  getScreenshot(result) {
    if (result.status === "failed") {
      for (const attachment of result.attachments) {
        if (attachment.name === "screenshot" && attachment.path) {
          return fs.readFileSync(attachment.path, "base64");
        }
      }
    }
    return "";
  }

  async onEnd() {
    this.processRetryResults();

    const totalDuration = (Date.now() - this.startTime) / 1000;
    const failedTests = this.results.filter(r => r.status === "failed");
    const passedTests = this.results.filter(r => r.status === "passed");
    const skippedTests = this.results.filter(r => r.status === "skipped");

    const xml = xmlbuilder.create("testsuites");
    xml.att({
      id: "",
      name: "",
      tests: this.results.length.toString(),
      failures: failedTests.length.toString(),
      passed: passedTests.length.toString(),
      skipped: skippedTests.length.toString(),
      errors: "0",
      time: totalDuration.toFixed(6),
    });

    const groupedResults = this.groupResultsByClassname();

    for (const classname in groupedResults) {
      const tests = groupedResults[classname];

      const testsuite = xml.ele("testsuite", {
        name: classname,
        timestamp: tests[0].timestamp,
        hostname: classname.includes("setup") ? "setup" : "chromium",
        tests: tests.length.toString(),
        failures: tests.filter(t => t.status === "failed").length.toString(),
        passed: tests.filter(t => t.status === "passed").length.toString(),
        skipped: tests.filter(t => t.status === "skipped").length.toString(),
        time: (
          tests.reduce((acc, curr) => acc + curr.duration, 0) / 1000
        ).toFixed(3),
        errors: "0",
      });

      tests.forEach(test => {
        if (test.name.includes("[")) {
          const testNames = test.name.split("[")[1].split("]")[0].split(",");

          testNames.forEach(name => {
            const testcase = testsuite.ele("testcase", {
              name: name,
              classname: test.classname,
              time: (test.duration / 1000).toFixed(3),
            });

            if (test.tags.length > 0) {
              const tagsElement = testcase.ele("tags");
              test.tags.forEach(tag => tagsElement.ele("tag", {}, tag));
            }

            if (test.status === "failed") {
              const failure = testcase.ele("failure", {
                message: `Test Case - ${name} Failed in Test Suite - ${test.classname}`,
                type: "FAILURE",
              });

              failure.dat(
                this.sanitizeXml(
                  `[chromium] › ${test.classname} › ${name}\n\n${test.error}`
                )
              );
            }
          });
        } else {
          const testcase = testsuite.ele("testcase", {
            name: test.name,
            classname: test.classname,
            time: (test.duration / 1000).toFixed(3),
          });

          if (test.tags.length > 0) {
            const tagsElement = testcase.ele("tags");
            test.tags.forEach(tag => tagsElement.ele("tag", {}, tag));
          }

          if (test.status === "failed") {
            const failure = testcase.ele("failure", {
              message: `Test Case - ${test.name} Failed in Test Suite - ${test.classname}`,
              type: "FAILURE",
            });

            failure.dat(
              this.sanitizeXml(
                `[chromium] › ${test.classname} › ${test.name}\n\n${test.error}`
              )
            );

            testcase.ele("system-out").dat(
              this.sanitizeXml(
                `[[ATTACHMENT|../test-results/${test.classname.replace(/\//g, "-")}-${test.name.replace(/ /g, "-")}-chromium/test-failed-1.png]]`
              )
            );

            if (test.screenshotBase64) {
              testcase.ele("screenshot", {}, test.screenshotBase64);
            }
          }

          if (test.status === "skipped") {
            testcase.ele("skipped", {
              message: `Test Case - ${test.name} Skipped in Test suite - ${test.classname}`,
              type: "SKIPPED",
            });
          }

          if (test.status === "passed") {
            testcase.ele("passed", {
              message: `Test Case - ${test.name} Passed in Test suite - ${test.classname}`,
              type: "PASSED",
            });
          }
        }
      });
    }

    fs.writeFileSync(
      "playwright-report/custom-results.xml",
      xml.end({ pretty: true })
    );

    console.log("Custom XML report generated: custom-results.xml");
  }

  processRetryResults() {
    this.results = [];

    for (const [testKey, attempts] of this.testAttempts) {
      const finalAttempt = attempts[attempts.length - 1];
      const resultToAdd = { ...finalAttempt };

      if (attempts.length > 1) {
        const retryInfo = `[Retry Info: ${attempts.length} attempts total]`;

        resultToAdd.error = resultToAdd.error
          ? `${retryInfo}\n${resultToAdd.error}`
          : retryInfo;
      }

      this.results.push(resultToAdd);
    }
  }

  groupResultsByClassname() {
    return this.results.reduce((acc, curr) => {
      (acc[curr.classname] = acc[curr.classname] || []).push(curr);
      return acc;
    }, {});
  }

  sanitizeXml(input) {
    if (!input) return "";
    return input.replace(
      /[^\x09\x0A\x0D\x20-\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}]/gu,
      ""
    );
  }
}

module.exports = CustomReporter;