const API = '/api/tarefas';


async function carregar() {
const res = await fetch(API);
const tarefas = await res.json();
document.getElementById('lista').innerHTML = tarefas.map(t => `
<li>${t.titulo} - ${t.concluida ? '✅' : '❌'}</li>
`).join('');
}


document.getElementById('form').onsubmit = async (e) => {
e.preventDefault();
const titulo = document.getElementById('titulo').value;
await fetch(API, {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ titulo })
});
document.getElementById('titulo').value = '';
carregar();
};


carregar();