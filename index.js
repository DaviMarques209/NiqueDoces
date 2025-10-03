function atualizarTotal(){

let total = 0

document.querySelectorAll('.checkbox-doce:checked').forEach(check => {
    let preco = Number(check.dataset.preco)
    let quantidade = Number(check.closest('.doce').querySelector('.quantidade-doce').value) || 1

    total += preco * quantidade
})

document.getElementById('total').innerHTML = total.toFixed(2).replace('.', ',')

}   

document.querySelectorAll('.checkbox-doce').forEach(ev => {
    ev.addEventListener('change', atualizarTotal)
})

document.querySelectorAll('.quantidade-doce').forEach(input => {
    input.addEventListener('input', atualizarTotal)
})

function enviarPedido() {
    const docesSelecionados = document.querySelectorAll('.checkbox-doce:checked');
    if (docesSelecionados.length === 0) {
        alert("Selecione pelo menos um doce!");
        return;
    }

    let sabores = [];
    docesSelecionados.forEach(check => {
        const nome = check.closest('.doce').dataset.nome;
        const quantidade = check.closest('.doce').querySelector('.quantidade-doce').value || 1;
        sabores.push(`${nome} x${quantidade}`);
    });

    const total = document.getElementById('total').innerText;
    const mensagem = `Olá, gostaria de encomendar alguns bombons:%0A${sabores.join('%0A')}%0ASubtotal: R$ ${total}`;

    const tel = document.getElementById('fazer-pedido').dataset.telefone;
    const url = `https://wa.me/${tel}?text=${mensagem}`;

    window.open(url, "_blank");
}   

document.getElementById('fazer-pedido').addEventListener('click', enviarPedido);
