import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsDateString, IsEnum } from 'class-validator';

export class DateRangeDto {
  @ApiProperty({ required: false })
  @IsDateString()
  @IsOptional()
  startDate?: string;

  @ApiProperty({ required: false })
  @IsDateString()
  @IsOptional()
  endDate?: string;
}

export class StatsPeriodDto {
  @ApiProperty({ enum: ['day', 'week', 'month', 'year'], default: 'month' })
  @IsEnum(['day', 'week', 'month', 'year'])
  @IsOptional()
  period?: 'day' | 'week' | 'month' | 'year';
}
