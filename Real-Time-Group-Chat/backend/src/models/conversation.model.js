import mongoose from "mongoose"


const conversationSchema = new mongoose.Schema({

    name: {
        type: String,
        trim: true,
        required: function () {
            return this.type === "group";
        }
    },
    type: {
        type: String,
        required: true,
        enum: ["private", "group"]
    },
    members: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }],

    admins: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }],
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    lastMessage: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Message",
        default: null
    },
    privateKey: {
        type: String,
        required: function () {
            return this.type === "private";
        }
    }
}, { timestamps: true })


conversationSchema.index(
    { privateKey: 1 },
    {
        unique: true,
        partialFilterExpression: {
            type: "private"
        }
    }
);


const conversationModel = mongoose.model("Conversation", conversationSchema)
export default conversationModel