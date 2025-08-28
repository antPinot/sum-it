import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TitleService {

  /**Observable qui fournit la route actuelle depuis le TitleStrategy */
  public currentTitle$ = new BehaviorSubject<string>('');

}
