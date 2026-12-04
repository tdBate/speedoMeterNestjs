import { IsBoolean, IsInt, IsNumber, IsOptional, IsPositive, IsString, Matches, Min } from "class-validator";

export class CreateAutokDto {
    @IsString()
    @Matches(/^[A-Z]{2}-[A-Z]{2}-[A-Z]{3}$/gm)
    licensePlate: string;

    @IsInt()
    @IsPositive()
    speed: number;

    @IsInt()
    @Min(0)
    fine: number;

    @IsOptional()
    @IsBoolean()
    active?: boolean
}
