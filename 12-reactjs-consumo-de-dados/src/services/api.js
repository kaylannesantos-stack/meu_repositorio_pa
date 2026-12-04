import axios from "axios";

const api = axios.create.create({
    baseURL: 'http://localhost3000',

    // Limite de 5 segundos para obter resposta da API.
    //Caso não obtenha os dados, irá parar a solicitação.
    timeout: 5000
})

export default api 