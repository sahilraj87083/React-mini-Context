import React , {useContext} from "react";
import UserContext from "../context/UserContext";
function Profile(){

    const {User} = useContext(UserContext);
    if(User == null || User.username == ""){
        return <h2>Please Login to view Profile</h2>
    }
    return (
        <div>
            <h2>Profile</h2>
            <p>Hello {User.username}, welcome</p>
            
        </div>
    )
}

export default Profile;