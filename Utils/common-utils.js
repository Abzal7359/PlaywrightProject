import cryptoJs from 'crypto-js';

export default class CommonUtils{
    constructor(){
        // this.encryptionKey = process.env.ENCRYPTION_KEY;
        if(process.env.SECRET_KEY){
            this.secretKey = process.env.SECRET_KEY;
        }else{
            throw new Error('SECRET_KEY is not set');
        }
    }
    encrypt(value){
        const encryptedValue = cryptoJs.AES.encrypt(value, this.secretKey).toString();
        console.log('encryptedValue',encryptedValue);
        return encryptedValue;
    }
    decrypt(value){
        const decryptedValue = cryptoJs.AES.decrypt(value, this.secretKey).toString(cryptoJs.enc.Utf8);
        console.log('decryptedValue',decryptedValue);
        return decryptedValue;

    }

}