import strict from "assert/strict";
import {Schema,mongoose} from "mongoose";



const directorySchema = new Schema({
    name:{
        type:String,
        required:true,
    },
    userId:{
        type:Schema.Types.ObjectId,
        required:true,
    },
    parentDirId:{
        type:Schema.Types.ObjectId,
       default:null,
       ref:'Directory'
    },

    
},{

    strict:"throw"
}
)

const Directory = mongoose.model("directories",directorySchema)

export default Directory