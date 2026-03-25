export default function Produtos() {
    return (
        <div>
            <h1> Banco de Talentos </h1>
            <p> Cadastre-se para que empresas de São Carlos encontrem você. </p>

            <br /><br />

            <form onsubmit="cadastrar(event)">

                <label>
                    <strong> Currículo </strong> (PDF ou DOC)<strong>: </strong>
                    <input required type="file" accept=".pdf,.doc,.docx" class="input_curriculo" />
                </label>

                <br /><br />

                <label>
                    <strong> Qualificações </strong> (opcional)<strong>: </strong>
                    <input type="file" accept=".pdf,.doc,.docx" class="input_qualificacoes" />
                </label>

                <br /><br />

                <label>
                    <strong> Link do Portfólio </strong> (opcional)<strong>: </strong>
                    <input type="url" size="49" placeholder="Behance, GitHub ou site pessoal." class="input_portfolio" />
                </label>

                <br /><br />

                <label>
                    <strong> Áreas em que deseja atuar: </strong>
                    <input required type="text" size="50" placeholder="Ex: atendimento, vendas, administrativo, TI..." class="input_area" />
                </label>

                <br /><br />
                <label>
                    <strong> Competências e Habilidades: </strong>
                    <input required type="text" size="48" placeholder="Ex: comunicação, organização, Excel, redes sociais..." class="input_competencias" />
                </label>

                <br /><br />

                <label>
                    <strong> Tipo de contratação: </strong>
                    <input type="radio" name="input_contratacao" value="efetivo" required /> Efetivo
                    <input type="radio" name="input_contratacao" value="temporario" /> Temporário
                </label>

                <br /><br />

                <label>
                    <strong> Pretensão Salarial </strong> (opcional)<strong>: </strong> R$
                    <input type="number" placeholder="Ex: 1.800 " class="input_salario" />
                </label>

                <br /><br />

                <button> Cadastrar </button>

                <form>

                    <p> <strong> Currículo </strong></p>
                    <div class="col-md-6">
                        <input required type="file" accept=".pdf,.doc,.docx" class="input_curriculo form-control" />
                    </div>
                    <p>PDF ou DOC,até 5 MB /letra pequena e transparente</p>

                    <br />

                    <p> <strong> Link do Portfólio </strong> (opcional) </p>
                    <div class="col-md-6">
                        <input type="url" placeholder="Behance, GitHub ou site pessoal." class="input_portfolio form-control" />
                    </div>

                    <br/>

                    <p> <strong> Qualificações </strong> (opcional) </p>
                    <div class="col-md-6">
                        <input type="file" accept=".pdf,.doc,.docx" class="input_qualificacoes form-control" />
                    </div>

                    <br />

                    <p><strong> Área de atuação </strong></p>
                    <div class="col-md-6">

                        <div class="input-group mb-3">
                            <select class="form-select" id="inputGroupSelect02">
                                <option hidden> Selecione sua área </option>
                                <option value="1">One</option>
                                <option value="2">Two</option>
                                <option value="3">Three</option>
                            </select>
                        </div>

                    </div>

                </form>

            </form>

        </div>
    )
}