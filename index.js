import express from 'express';

const server = express();
var listaJogadores = [];

server.use(express.urlencoded({extended:true}));

server.get('/', (requisicao, resposta) => {
    resposta.send(`<h1>Inclua /jogador no final da url para ser redirecionado para o formulário de cadastro de jogadores.</h1>`);
})

//Diferente do método get, que exigia do usuário a passagem de parametros por meio da url, iremos utilizar o método post.
//Método post adiciona um novo recurso no servidor

//posso ter o mesmo endpoint com métodos diferentes. Ex: endpoint jogador com método get e post.

//proposta - enviar dados de um jogador usando um formulario html
//a aplicação deve fornecer o formulátio html
server.get("/jogador", (requisicao, resposta) => {
    //retornar uma página contendo formulário html
    resposta.send(`
    <!doctype html>
    <html lang="pt-br">
        <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1">
            <title>Formulário de cadastro de jogador</title>
            <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB" crossorigin="anonymous">
        </head>
        <body>
            <div class="bg-success bg-gradient mh-100 mw-100 d-flex  align-items-center" style="height:100vh" width="100vw"> 
                <div class="container bg-primary rounded h-75 w-50 shadow p-3  bg-white" style="height: 100px width:200px">
                    <h3 class="display-3 fw-normal text-center">Cadastro de Jogadores </h3>
                    <form method="POST" action="/jogador">
                        <div class="mb-3 mt-3">
                            <label for="nome" class="form-label">Nome do jogador</label>
                            <input type="text" class="form-control" id="nome" name="nome">
                        </div>

                        <div class="mb-3 mt-3">
                            <label for="apelido" class="form-label">Nickname</label>
                            <input type="text" class="form-control" id="apelido" name="apelido">
                        </div>

                        <label for="nivel" class="form-label">Nível do jogador</label>
                        <select class="form-select mb-3" aria-label="seleção de nivel do jogador" id="nivel" name="nivel">
                            <option selected>Selecione o nível do jogador</option>
                            <option value="Iniciante">Iniciante</option>
                            <option value="Experiente">Experiente</option>
                            <option value="Expert">Expert</option>
                        </select>
                        
                        <button type="submit" class="btn btn-success mt-3 fw-bold w-100 p-2">Cadastrar Jogador</button>
                    </form>
                </div> 
            </div>
            <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js" integrity="sha384-FKyoEForCGlyvwx9Hj09JcYn3nv7wiPVlz7YYwJrWVcXK/BmnVDxM+D2scQbITxI" crossorigin="anonymous"></script>
        </body>
    </html>
    
    `);
})


//espera por dados de um formulario html
server.post("/jogador", (requisicao, resposta) => {
    //deve adicionar um novo jogador
    //usando o método post o formulário html envia os seus dados no corpo da requisição
    const nome = requisicao.body.nome;
    const apelido = requisicao.body.apelido;
    const nivel = requisicao.body.nivel;

    listaJogadores.push(
        {
            "nome": nome,
            "apelido": apelido,
            "nivel": nivel
        }
    );

    resposta.redirect("/listaJogadores");
});

server.get("/listaJogadores", (requisicao, resposta) => {
    resposta.write(`
        <!doctype html>
        <html lang="pt-br">
        <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1">
            <title>Formulário de cadastro de jogador</title>
            <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB" crossorigin="anonymous">
        </head>
        <body>
            <div class="bg-success bg-gradient mh-100 mw-100 d-flex  align-items-center" style="height:100vh" width="100vw"> 
                <div class="container bg-primary rounded h-75 w-50 shadow p-3  bg-white overflow-auto" style="max-height: 400px width:200px">  
                    <h5 class="display-5 fw-normal text-center">Lista de Jogadores </h5>
                    <table class="table table-striped table-hover table-bordered">
                        <thead>
                            <tr>
                                <th scope="col">#</th>
                                <th scope="col">Nome</th>
                                <th scope="col">Apelido</th>
                                <th scope="col">Nível</th>
                            </tr>
                        </thead>
                        <tbody>
    `);
    for (let i = 0; i < listaJogadores.length; i++) {
        const jogador = listaJogadores[i];
        resposta.write(`
            <tr>
                <td>${i+1} </td>
                <td>${jogador.nome} </td>
                <td>${jogador.apelido} </td>
                <td>${jogador.nivel} </td>
            </tr>    
        `);
    }
    resposta.write(`
                        </tbody>
                    </table>
                <a href="/jogador" class="btn btn-success fw-bold w-100 p-2"> Continuar cadastrando</a>
                </div>
            </div>
            <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js" integrity="sha384-FKyoEForCGlyvwx9Hj09JcYn3nv7wiPVlz7YYwJrWVcXK/BmnVDxM+D2scQbITxI" crossorigin="anonymous"></script>
        </body>
         </html>    
    `)
    resposta.end();

})

const port = process.env.PORT || 3000;
server.listen(port, () => {
    console.log(`Servidor escutando na porta ${port}`)
});