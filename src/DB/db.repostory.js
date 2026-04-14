 export class DBrepostory{
    model;
    constructor(model){
        this.model= model
    }

    async create(item){
        return  await this.model.create(item)
    }
    async update(filter,update,options){
       return await this.model.findOneAndUpdate(filter,update,{ returnDocument: "after" })
    }
    //  async getone(filter){
    //   return await this.model.findOne(filter)
    // }
    async getone(filter, projection = {}, options = {}) {
  //let query =
   return await this.model.findOne(filter, projection);

//   if (options.populate) {
//     query = query.populate(options.populate);
//   }

//   return await query;
}


     async getall(filter){
       return await this.model.find(filter)
    }
     async delete(filter){
        return await this.model.deleteOne(filter)
    }
}