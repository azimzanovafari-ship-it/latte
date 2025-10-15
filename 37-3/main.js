let inp = document.getElementById("inp");
let imgInp = document.getElementById("imgInp");
let btnAdd = document.getElementById("btnAdd");
let list = document.getElementById("list");
let dark = document.getElementById("dark");
let light = document.getElementById("light");

btnAdd.onclick = () => {
    const text = inp.value.trim();
    const imgURL = imgInp.value.trim();

    if(!text) return;

    let li = document.createElement('li');
    let img = document.createElement('img');
    let p = document.createElement('p');
    let div = document.createElement('div');
    let buttonChange = document.createElement('button');
    let buttonDelete = document.createElement('button');

    buttonChange.textContent = 'Change';
    buttonDelete.textContent = 'Delete';
    
    p.textContent = text;
    img.src = imgURL || 'https://via.placeholder.com/80'; // если ссылка не введена — заглушка
    img.alt = 'task image';

    div.append(buttonChange);
    div.append(buttonDelete);

    li.append(img);
    li.append(p);
    li.append(div);
    list.append(li);

    inp.value = '';
    imgInp.value = '';
    
    buttonDelete.onclick = () => {
        li.remove();
    }

    buttonChange.onclick = () => {
        p.classList.toggle('done');
    }
}

dark.onclick = () => {
    document.body.style.backgroundColor = 'black'
    document.body.style.color = 'white'
}

light.onclick = () => {
    document.body.style.backgroundColor = 'white'
    document.body.style.color = 'black'
}
