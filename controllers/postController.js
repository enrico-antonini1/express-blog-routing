import post from "../assets/data.js";

// INDEX
function index(req, res) {
  res.json(post);
}

// SHOW
function show(req, res) {
  const id = parseInt(req.params.id);

  const actualPost = post.find((p) => p.id === id); 

  res.json(actualPost);
}

// STORE
function store(req, res) {
  const data = req.body; // da dove prendo i dati
 
  const newId = post[post.length -1].id +1
  const newPost = {
    id: newId,
    ...data,
  };
  post.push(newPost)

  res.status(201); // creato
  res.json(newPost) // mostro
}

// UPDATE
function update(req, res) {
  const id = parseInt(req.params.id);

  const actualPost = post.find((p) => p.id === id);

  const data = req.body; // da dove prendo i dati

  actualPost.titolo = data.titolo;
  actualPost.contenuto = data.contenuto;
  actualPost.immagine = data.immagine;
  actualPost.tags = data.tags;

  res.json(actualPost);
}

// MODIFY
function modify(req, res) {
  const id = req.params.id;
  res.json("Hai modificato parte del post n°" + id);
}

// DESTROY
function destroy(req, res) {
  const id = parseInt(req.params.id);

  const actualPost = post.find((p) => p.id === id);

  post.splice(post.indexOf(actualPost), 1);

  res.sendStatus(204); 
  
}

export default {
  index,
  show,
  store,
  modify,
  update,
  destroy,
};
