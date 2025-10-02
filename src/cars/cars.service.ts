import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { CarInterface } from "./interfaces/car.interface";
import { v4  as uuid } from "uuid";
import { CreateCarDto } from "./dtos/create-car.dto";
import { UpdateCarDto } from "./dtos/update-car.dto";
import { PrismaService } from "src/prisma/prisma.service";


@Injectable()
export class CarsService {

  constructor(private  prisma?: PrismaService){}

  
  getCars(){
      return this.prisma.cars.findMany();
  }

  getCarById(id: number){

      this.prisma.cars.findFirst({
        where: {
          id: id
        }
      })
  }

  async create(createCarDto: CreateCarDto){

      let existe = await this.prisma.brands.findFirst({ 
        where: {
          id: createCarDto.brand_id
        }
      });

      if(!existe){
        throw new BadRequestException(`Brand with id ${createCarDto.brand_id} not found.`);
      }

      let carro = await this.prisma.cars.findFirst({
        where: {
          plate: createCarDto.plate
        }
      });

      if(carro){
        throw new BadRequestException(`Car with plate ${createCarDto.plate} already exists.`);
      } 


      const newCar = await this.prisma.cars.create({
        data: {
          model: createCarDto.model,
          release_date: new Date(createCarDto.release_date),
          plate: createCarDto.plate,
          is_available: createCarDto.is_available,
          brand_id: createCarDto.brand_id
        }
       })  
     
      return {
        data: newCar 
      } 
  }

  // update(id: string , updateCarDto: UpdateCarDto){
  //     let carDB = this.getCarById(id);

  //     if(updateCarDto.id && updateCarDto.id !== id){
  //       throw new BadRequestException(`Update car with id ${id} not found.`);
  //     }
  //     this.cars = this.cars.map(car => {
  //       if(car.id==id){
  //         carDB={
  //             ...carDB,
  //             ...updateCarDto,
  //             id
  //         }
  //         return carDB;
  //       }
  //       return car;
  //     })

  //     return carDB;


  // }

  // delete(id: string){
  //     const car = this.getCarById(id);
  //     this.cars = this.cars.filter(car => car.id !== id);
  // }



}
  

