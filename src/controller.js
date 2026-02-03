import { nanoid } from "nanoid";
import notes from "../src/notes.js";

//MEMBUAT NOTE BARU
export const createNote = (req, res, next) => {
  const { title = "untilted", tags, body } = req.body;
  const id = nanoid(16);
  const createdAt = new Date().toISOString();
  const updatedAt = createdAt;

  const newNote = { title, tags, body, id, createdAt, updatedAt };
  notes.push(newNote);

  const isSucces = notes.filter((note) => note.id === id).length > 0;

  //JIKA BERHASIL
  if (isSucces) {
    return res.status(201).json({
      status: "success",
      message: "Catatan berhasil ditambahkan",
      data: { noteId: id },
    });
  }

  //JIKA GAGAL
  return res.status(500).json({
    status: "fail",
    message: "Catatan gagal ditambahkan",
  });
};

//AKSES TAMAB
export const getNotes = (req, res) => {
  return res.json({
    status: "success",
    data: { notes },
  });
};

//AKSES EDIT NOTE BERDASARKAN ID (DENGAN DI KLIK BOXNYA)
export const getNoteById = (req, res) => {
  const { id } = req.params;
  const note = notes.find((n) => n.id === id);

  if (note) {
    return res.json({
      status: "success",
      data: { note },
    });
  }
  return res.status(404).json({
    status: "fail",
    message: "Catatan tidak ditemukan",
  });
};

//EDIT NOTE BERDASARKAN ID
export const editNoteById = (req, res) => {
  //MENDAPATKAN DATA DARI PARAMATER
  const { id } = req.params;
  const { title, tags, body } = req.body;
  const updatedAt = new Date().toISOString();
  //MENCARI INDEX ID YANG SESUAI
  const index = notes.findIndex((n) => n.id === id);

  //ASAL INDEX ID BUKAN -1, KARENA TIDAK ADA DATA YG MEMILIKI INDEX -1/TIDAK ADA
  if (index !== -1) {
    notes[index] = { ...notes[index], title, tags, body, updatedAt };
    return res.json({
      status: "success",
      message: "Catatan berhasil diperbarui",
    });
  }

  return res.json({
    status: "fail",
    message: "Catatan gagal diperbarui, Id tidak ditemukan",
  });
};

//DELETE NOTE BERDASRAKAN ID
export const deleteNoteById = (req, res) => {
  const { id } = req.params;
  const index = notes.findIndex((n) => n.id === id);

  if (index !== -1) {
    notes.splice(index, 1);
    return res.json({
      status: "success",
      message: "Catatan berhasil disimpan",
    });
  }
  return res.status(404).json({
    status: "fail",
    message: "Catatan gagal dihapus, ID tidak ditemukan",
  });
};
