import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  ParseUUIDPipe,
  Patch,
  Post,
  UsePipes, ValidationPipe
} from "@nestjs/common";
import { CarsService } from "./cars.service";
import { CreateCarDto } from "./dtos/create-car.dto";
import { UpdateCarDto } from "./dtos/update-car.dto";


@Controller('cars')
@UsePipes(ValidationPipe)//se puede a nivel de controlador o metodo
export class CarsController {

  constructor(private readonly carsService: CarsService) {}


  @Get()
  getAllCars(){
    return this.carsService.getCars();
  }

  @Get(':id')
  getCar(@Param('id' , ParseUUIDPipe  ) id: string){
    // return {
    //   carro: this.carsService.getCarById(id),
    // }
  }

  @Post()
  createCar(@Body() createCarDto: CreateCarDto){
    return this.carsService.create(createCarDto);
  }


  @Patch(":id")
  updateCar(@Body() updateCarDto: UpdateCarDto ,
            @Param('id' , ParseUUIDPipe  ) id: string){
               
    /*return {
      message: `Updato car :${ id } com sucesso!`,
      data: updateCarDto
    };*/
  }

  @Delete(":id")
  deleteCar(@Param('id' , ParseUUIDPipe ) id: string){

    
      message: `Deleto car :${id} com sucesso!`

    
  }
}
