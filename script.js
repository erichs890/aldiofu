const nome = document.querySelector('#nome')
const fotoDiv = document.querySelector('#foto')
const botao = document.querySelector('#botao')
const form = document.querySelector('form')

async function pegarFoto(nome) {
    try{
        fotoDiv.innerHTML = ''
        const resposta = await fetch(`https://api.github.com/users/${nome}`)
        const dados = await resposta.json()
        const fotoGit = document.createElement('img')
        fotoGit.src = dados.avatar_url
        fotoDiv.appendChild(fotoGit)
        fotoGit.width = '200'
        fotoGit.height = '200'
    }catch(erro){   
        document.write('Deu erro, tu é burro?')}
}
function apertar(e){
    e.preventDefault()
    pegarFoto(nome.value)
}

form.addEventListener('submit', apertar)