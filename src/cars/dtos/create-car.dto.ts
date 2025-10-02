
import { IsAlpha, IsAlphanumeric, IsDate, IsDateString, IsInt, IsNotEmpty } from "class-validator";

export class CreateCarDto {

    @IsNotEmpty({
        message: 'Id de marca es obligatorio'
    })
    @IsInt({
        message: 'El id debe ser un numero entero'
    })
    brand_id: number;


    @IsNotEmpty({})
    @IsAlphanumeric()
    model: string;

    @IsNotEmpty({})
    @IsAlphanumeric()
    plate: string;
    //fechas: siempre en string
    // en los dtos
    @IsDateString( )
    release_date: string;

    @IsNotEmpty({})
    is_available: boolean;

}
