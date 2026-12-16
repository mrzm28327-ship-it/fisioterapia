import PaginaLayout from '../components/PaginaLayout'
import Botao from '../components/Botao'
import './Fisioterapeuta.css'

function Fisioterapeutas() {
    const Fisioterapeutas = [
        { id: 1, nome: 'Dr. João Silva', email: 'joao@clinica.com', especialidade: 'Aculputura' },
        { id: 2, nome: 'Dra. Maria Souza', email: 'maria@clinica.com', especialidade: 'CardioVascular' },
        { id: 3, nome: 'Dr. Pedro Santos', email: 'pedro@clinica.com', especialidade: 'Aquática' }
    ]

    return (
        <PaginaLayout>
            <div className="pagina-Fisioterapeutas">
                <div className="cabecalho-Fisioterapeutas">
                    <h1>Fisioterapeutas cadastrados</h1>
                    <Botao type="button">Novo Fisioterapeuta</Botao>
                </div>

                <table className="tabela-Fisioterapeuta">
                    <thead>
                        <tr>
                            <th>Nome</th>
                            <th>E-mail</th>
                            <th>Especialidade</th>
                            <th>Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {Fisioterapeutas.map((Fisioterapeuta) => (
                            <tr key={Fisioterapeuta.id}>
                                <td>{Fisioterapeuta.nome}</td>
                                <td>{Fisioterapeuta.email}</td>
                                <td>{Fisioterapeuta.especialidade}</td>
                                <td>
                                    <button className="botao-acao">
                                        Editar
                                    </button>
                                    <button className="botao-acao botao-excluir">
                                        Excluir
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </PaginaLayout>
    )
}

export default Fisioterapeutas