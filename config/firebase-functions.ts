import { error } from "console";
import { auth, db } from "./firebase-config";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { ref, set, get } from "firebase/database";
import { message } from "antd";
import { serialize } from "v8";

// sigup functions
const signup = (model:any) => {

return    createUserWithEmailAndPassword(auth,model.Email,model.password).then((res)=>{
    set(ref(db,`users/${res.user.uid}`),{model})
    console.log("Successfully SignUp Page")
}).catch((err)=>{
    console.log(err)


})

};
export { signup };
// End------

// Login functions
const login = (email: string ,password:any) => {
   
    return signInWithEmailAndPassword(auth,email,password)
    .then((res)=>{
        
        console.log("successfully"+res)
        set(ref(db,`users/${res.user.uid}`),{
            email: email,
            password: password
        })

    }).catch((err)=>{
        console.log("successfully"+err)
    })
};
export { login };
// End------


