import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Admission } from './admission.entity';
import { CreateAdmissionDto } from './dto/create-admission.dto';

@Injectable()
export class AdmissionService {

  constructor(
    @InjectRepository(Admission)
    private admissionRepository: Repository<Admission>,
  ) {}

  async getAllStudents() {
    return await this.admissionRepository.find();
  }

  async createStudent(createAdmissionDto: CreateAdmissionDto) {

    const student =
      this.admissionRepository.create(createAdmissionDto);

    return await this.admissionRepository.save(student);
  }
}