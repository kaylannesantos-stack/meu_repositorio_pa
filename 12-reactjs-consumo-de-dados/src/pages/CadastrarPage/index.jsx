import './styles.css'
export default function Cadastrar(){
    const [nome, setNome ] = useState('')
    const [email, setEmail] = useState('')
    const [telefone, setTelefone ] = useState('')
    const [mensagem, setMensagem ] = useState('')
    const [erro, setErro] = useState('')

    async function cadastrarCliente(event) {
        event.preventDefault()
        setMensagem('')
        setErro('')

        try {
            await api.post('/usuarios', {nome, email, telefone})
            setNome('')
            setEmail('')
            setTelefone('')
            setMensagem('Usuário cadastrodo com sucesso!')
            
        } catch (error) {
            console.log('Erro ao cadastrar usuário:', error)
            setErro('Não foi possível cadastrar no momento.')
        }

    }

    return(
        <div>
        <h1>Cadastrar Clientes</h1>
    <p>Preencha os campos abaixo:</p>
    <form onSubmit={cadastrarCliente}>
        <label htmlFor="nome">Nome completo</label>
        <input 
        type="text"
        id='nome'
        onChange={event => setNome(event.target.value)}
        placeholder='Ex.: Ana Silva'
        required
        value={nome}
        />

        <label htmlFor="email">E-mail</label>
        <input 
        type="email"
        id='email'
        onChange={event => setEmail(event.target.value)}
        placeholder='Ex.: ana@email.com'
        required
        value={email}
        />

        <label htmlFor="telefone">Telefone</label>
        <input 
        type="telefone"
        id='telefone'
        onChange={event => setTelefone(event.target.value)}
        placeholder='Ex.: 71 98946-4549'
        required
        value={telefone}
        />
        <button type='submit'>Cadastrar</button>



    </form>
    
    </div>
    )

}


    