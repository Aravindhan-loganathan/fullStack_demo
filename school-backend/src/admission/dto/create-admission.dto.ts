import { ApiProperty }
from '@nestjs/swagger';

export class CreateAdmissionDto {

  @ApiProperty()
  student_name!: string;

  @ApiProperty()
  date_of_birth!: string;

  @ApiProperty()
  gender!: string;

  @ApiProperty()
  phone_number!: string;
}