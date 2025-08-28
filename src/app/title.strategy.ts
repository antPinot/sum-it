import { inject, Injectable } from "@angular/core";
import { Title } from "@angular/platform-browser";
import { RouterStateSnapshot, TitleStrategy } from "@angular/router";
import { TitleService } from "./services/title/title.service";

@Injectable({providedIn : "root"})
export class SumItTitleStrategy extends TitleStrategy {

    private title = inject(Title)
    private titleService = inject(TitleService)

    override updateTitle(routerState: RouterStateSnapshot): void {
        const currentTitle = this.buildTitle(routerState);
        if (currentTitle !== undefined){
            this.title.setTitle(`${currentTitle}`)
            this.titleService.currentTitle$.next(currentTitle)
        }
    }

}