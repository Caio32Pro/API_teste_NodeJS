const express = require("express")
const app = express()
app.use(express.json())
let alunos = [{
    "nome" : "Lucas",
    "ra" : 203514
},
{
    "nome" : "Caio",
    "ra" : 203447
}
]

app.get('/', (req, res) => {
    res.send("Hello World!")
})

app.get('/alunos', (req, res)=>{
    res.send(alunos)
})

app.get('/alunos/:index', (req,res)=>{
    const index = req.params.index
    const aluno = alunos[index]
    res.send(aluno)
})

app.post("/add_aluno", (req, res) => {
    const {nome, ra} = req.body
    const aluno = {"nome":nome, "ra":ra}
    alunos.push(aluno)
    res.send("Aluno cadastrado com sucesso!")
})

app.delete("/delete", (req, res)=>{
    const {nome, ra} = req.body
    const aluno = {"nome":nome, "ra":ra}
    alunos.pop(aluno)
    res.send("Aluno excluído com sucesso")
})

app.delete("/alunos/del_aluno/:ra", (req, res)=>{
    const ra = req.params.ra
    const alunoIndex = alunos.findIndex(aluno => aluno.ra == ra)
    if (alunoIndex === -1) {
        res.send("Aluno não encontrado")
    } else {
        const alunoRemovido = alunos[alunoIndex]
        alunos.splice(alunoIndex, 1)
        res.send("Aluno deletado com sucesso")
    }
})

/*app.delete("/alunos/del_aluno/:ra", (req, res)=>{
    const ra = req.params.ra
    let aluno_encontrado = null
    alunos.forEach(aluno =>{
        if (aluno.ra == ra){
            aluno_encontrado = aluno
            alunos.pop(aluno_encontrado)
        }
    });
    if(aluno_encontrado == null){
        res.send("Aluno não encontrado")
    }
    else{
        res.send("Aluno deletado com sucesso")
    }
})*/

/*
app.get("/get_aluno/:ra", (req, res)=>{
    const ra = req.params.ra
    let aluno_encontrado = null
    alunos.forEach(aluno =>{
        if (aluno.ra == ra){
            aluno_encontrado = aluno
        }
    });
    if(aluno_encontrado == null){
        res.send("Aluno não encontrado")
    }
    else
        res.send(aluno_encontrado)
})
*/

app.listen(3000, ()=> {
    console .log("API rodando na porta 3000")
})