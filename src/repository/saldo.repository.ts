import { Saldo } from "../entities/ISaldo.js"; 
import { prisma } from "../prismaClient.js";

export class SaldoRepository{
    constructor(){}

    async findByUsuarioId(usuarioId: number):Promise<Saldo | null>{
        const rows = await prisma.$queryRaw`
            select id, login from "Usuario" where "Usuario"."login" = ${usuarioId}
        ` as Saldo[];

        if(rows.length == 0){
            return null;
        }
        
        return rows[0];
    }

    
}