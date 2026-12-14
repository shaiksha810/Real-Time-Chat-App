import mongoose from "mongoose"
import bcrypt from 'bcryptjs';


const userSchema = new mongoose.Schema({

    name:{
        type:String,
        required:true,
        trim:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
    },
    password:{
        type:String,
        required:true,
        select:false
    },
    avatar:{
        type:String,
        default:null
    },
    lastSeen:{
        type:Date,
        default:null
    },
    refreshToken:{
        type:String,
        default:null,
        select: false
    }
}, { timestamps: true })


userSchema.pre('save', async function () {
  if (this.isModified('password')) this.password = await bcrypt.hash(this.password, 10);
});


userSchema.methods.comparePassword = async function (candidate) {
  return bcrypt.compare(candidate, this.password);
};


const userModel = mongoose.model("User", userSchema)
export default userModel