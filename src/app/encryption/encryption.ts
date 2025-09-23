import { Injectable } from '@angular/core';
import * as CryptoJS from 'crypto-js';

@Injectable({
  providedIn: 'root'
})
export class Encryption {
  
  private claveSecreta = 'Eg4TuO6Ygjvj3S+m'; // 16 caracteres = 16 bytes
  private iv = '1444582558585856'; // 16 caracteres = 16 bytes

  constructor() { }

  public encriptar(texto: string): string {
  const clave = CryptoJS.enc.Utf8.parse(this.claveSecreta);
  const iv = CryptoJS.enc.Utf8.parse(this.iv);

  const textoCifrado = CryptoJS.AES.encrypt(texto, clave, {
    iv: iv,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7
  });
  return textoCifrado.toString();
}
  public desencriptar(textoCifrado: string): string {
    const bytes  = CryptoJS.AES.decrypt(textoCifrado, this.claveSecreta);
    return bytes.toString(CryptoJS.enc.Utf8);
  }

}
