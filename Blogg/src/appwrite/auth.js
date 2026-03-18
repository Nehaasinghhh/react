import config from "../config/config";

export class AuthService {
    client = new client ();
    account;
    constructor(){
        this.client
        .setEndpoint(config.appwriteUrl)
        .setProject(config.appwriteProjectID);
        this.account=new Account (this.client);

    }
}

const authService = AuthService();
export default authService
   