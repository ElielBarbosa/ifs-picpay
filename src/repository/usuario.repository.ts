import { Usuario } from "../entities/IUsuario.js";
import { prisma } from "../prismaClient.js";

export class UsuarioRepository{
    constructor(){}

    async findByLogin(login:String): Promise<Usuario| null>{
        const rows = await prisma.$queryRaw`
            select usuario, id from "Usuario" where login = ${login}
        ` as Usuario[];

        if(rows.length == 0){
            return null;
        }
        
        return rows[0];
    }

    async listALL(): Promise<Usuario[] | null>{
        const rows = await prisma.$queryRaw`
            select id, login from "Usuario"
        ` as Usuario[];

        if(rows.length == 0){
            return null;
        }

        return rows;
    }

    async criar(login: string):Promise<void>{
            const rows = await prisma.usuario.create({
                data:{
                    login: login
                }
            })
    }
}