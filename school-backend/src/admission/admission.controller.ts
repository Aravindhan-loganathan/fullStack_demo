import { Controller, Get, Post, Body} from '@nestjs/common';
import { AdmissionService } from './admission.service';
import { CreateAdmissionDto } from './dto/create-admission.dto';

@Controller('admissions')
export class AdmissionController {

  constructor(
    private readonly admissionService: AdmissionService,
  ) {}

  @Get()
  async getAllStudents() {
    return await this.admissionService.getAllStudents();
  }
  @Post()
  async createStudent(
    @Body() createAdmissionDto: CreateAdmissionDto,
  ) {
    return await this.admissionService.createStudent(
      createAdmissionDto,
    );
  }
}