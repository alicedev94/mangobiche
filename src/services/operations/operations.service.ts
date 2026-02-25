import { newError } from "./global.error.ts";

export class Operation {
    constructor( ) {}

    public static newProject (cost: number, priority: number, balance: number): unknown {

        let result: number[] = [];
         

        try {
            result.push(1);
        } catch (error) {
            console.error("Error: ", newError(error));
        }

       
        return result; 
    };
    
}

