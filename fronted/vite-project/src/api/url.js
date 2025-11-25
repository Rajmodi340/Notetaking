import axios from "axios";
const Backend_Url=axios.create({
    baseURL:"http://localhost:3000/api/v1/note/"
})
export default Backend_Url;