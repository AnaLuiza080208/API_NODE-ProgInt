import { db } from "../services/firebase.js";
import { collection, getDocs, doc, getDoc, addDoc, updateDoc, deleteDoc } from "firebase/firestore";


// referência da coleção "tarefas"
const tarefasRef = collection(db, "tarefas");

// listar todas
exports.listar = async (req, res) => {
  try {
    const snapshot = await getDocs(tarefasRef);
    const lista = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json(lista);
  } catch (err) {
    res.status(500).json({ error: "Erro ao listar tarefas" });
  }
};

// buscar por id
exports.buscarPorId = async (req, res) => {
  try {
    const ref = doc(db, "tarefas", req.params.id);
    const snap = await getDoc(ref);

    if (!snap.exists()) return res.status(404).json({ error: "Tarefa não encontrada" });

    res.json({ id: snap.id, ...snap.data() });
  } catch (err) {
    res.status(500).json({ error: "Erro ao buscar tarefa" });
  }
};

// criar nova tarefa
exports.criar = async (req, res) => {
  try {
    const { titulo, descricao = "", status = "pendente", prioridade = "media", data = null } = req.body;

    if (!titulo || titulo.trim() === "") {
      return res.status(400).json({ error: 'Campo "titulo" é obrigatório.' });
    }

    const nova = {
      titulo: titulo.trim(),
      descricao,
      status,
      prioridade,
      data
    };

    const docRef = await addDoc(tarefasRef, nova);
    res.status(201).json({ id: docRef.id, ...nova });
  } catch (err) {
    res.status(500).json({ error: "Erro ao criar tarefa" });
  }
};

// atualizar tarefa
exports.atualizar = async (req, res) => {
  try {
    const ref = doc(db, "tarefas", req.params.id);
    const snap = await getDoc(ref);

    if (!snap.exists()) return res.status(404).json({ error: "Tarefa não encontrada" });

    const { titulo, descricao, status, prioridade, data } = req.body;

    // atualizar somente campos enviados
    const atualizado = {
      titulo: titulo !== undefined ? titulo : snap.data().titulo,
      descricao: descricao !== undefined ? descricao : snap.data().descricao,
      status: status !== undefined ? status : snap.data().status,
      prioridade: prioridade !== undefined ? prioridade : snap.data().prioridade,
      data: data !== undefined ? data : snap.data().data
    };

    await updateDoc(ref, atualizado);
    res.json({ id: ref.id, ...atualizado });
  } catch (err) {
    res.status(500).json({ error: "Erro ao atualizar tarefa" });
  }
};

// remover tarefa
exports.remover = async (req, res) => {
  try {
    const ref = doc(db, "tarefas", req.params.id);
    const snap = await getDoc(ref);

    if (!snap.exists()) return res.status(404).json({ error: "Tarefa não encontrada" });

    await deleteDoc(ref);
    res.json({ message: "Tarefa removida" });
  } catch (err) {
    res.status(500).json({ error: "Erro ao remover tarefa" });
  }
};
