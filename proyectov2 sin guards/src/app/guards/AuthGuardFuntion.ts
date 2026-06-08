import { inject } from "@angular/core";
import { CanActivateFn, Router } from "@angular/router";
import { StorageService } from "../services/storage-service.service";



export const authGuard: CanActivateFn = (route, state) =>{
    
    const storageService = inject(StorageService);
    const router = inject(Router);
    console.log("Verificando si el usuario esta logueado");
    if(storageService.isLoggedIn()){
        console.log("Usuario esta logueado");
        return true;
    }else{
        console.log("Usuario no esta logueado, redirigiendo a login");
        router.navigate(['/login']);
        return false;
    }
};