import { Injectable, NotFoundException } from "@nestjs/common";
import { CreateBrandDto } from './dto/create-brand.dto';
import { UpdateBrandDto } from './dto/update-brand.dto';
import { Brand } from "./entities/brand.entity";
import { v4 as uuid } from "uuid";

@Injectable()
export class BrandsService {

  private brands : Brand[] = [
    {
      id: uuid(),
      name: 'Toyota',
      created_at: new Date(),
    }
  ]


  create(createBrandDto: CreateBrandDto) {
    //return 'This action adds a new brand';
    const brand: Brand = {
      id: uuid(),
      name: createBrandDto.name,
      created_at: new Date(),
    }

    this.brands.push(brand);
    return brand;
  }

  findAll() {
    //return `This action returns all brands`;
    return this.brands;
  }

  findOne(id: string) {
    //return `This action returns a #${id} brand`;
    const brand = this.brands.find((brand) => brand.id === id);
    if (!brand) {
      throw new NotFoundException(`Brand with id ${id} not found`);
    }else{
      return brand;
    }
  }

  update(id: string, updateBrandDto: UpdateBrandDto) {

     let brandDB = this.findOne(id);
     this.brands = this.brands.map(brand => {
       if (brand.id === id) {
         brandDB.updated_at = new Date()
         brandDB = {
           ...brandDB , ...updateBrandDto

         }
         return brandDB;
       }else{
         return brand;
       }

     })
    return updateBrandDto;
  }

  remove(id: string) {
    this.brands = this.brands.filter(brand => brand.id !== id);
  }
}
