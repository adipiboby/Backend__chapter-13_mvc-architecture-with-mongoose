import {model,Schema} from "mongoose"

const UserSchema =new Schema( {
    name:{
    type:String,
    required:true,
    minLength:[3,"name filed should be at least 3 charecters"]
    },
    email:{
   type:String,
   required:true,
   unique:true,
   match:[/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+.[a-zA-z]{2,}$/,"please enter valid email"]

    },
    password:{
        type:String,
        minLength:[4,"please enter more than 4 charecters"]
    },
    rootDirId:{
       type:Schema.Types.ObjectId,
       ref:"Directory"
    },
    
},
{
    strict:"throw"
}
)

const User = model("user",UserSchema)

export default User