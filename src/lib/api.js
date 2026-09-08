const API_URL = "http://localhost:3000/eureka";
const createTag = async (data) => {
  const response = await fetch(`${API_URL}/tag`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ libelle: data.libelle }),
  });
  if (!response.ok) {
    throw new Error("Erreur lors de l'ajout du tag");
  }
  return response.json();
};

const createProject = async (data) => {
  const response = await fetch(`${API_URL}/projet`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      titre: data.titre,
      description: data.description,
      tags: data.tags.split(","),
      notes: data.notes,
      etat: data.etat,
    }),
  });
  if (!response.ok) {
    throw new Error("Erreur lors de l'ajout du projet");
  } else {
    return response;
  }
};
const getItem = async (item) => {
  try {
    let response = await fetch(`${API_URL}/${item}`);
    response = await response.json();
    if (!response.ok) {
      throw new Error("Erreur lors de l'ajout du tag");
    }
    return response;
  } catch (err) {
    throw new Error(`Erreur lors de la recuperation de ${item}`);
  }
};
const deleteItem = async (id, item) => {
  try {
    let response = await fetch(`${API_URL}/${item}/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) {
      throw new Error("Erreur lors de l'ajout du tag");
    }
    return response;
  } catch (err) {
    throw new Error(`Erreur lors de la supression du ${item}`);
  }
};
const updateProjet = async (id, data) => {
  try {
    let response = await fetch(`${API_URL}/projet/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...data,
        tags: data.tags.split(","),
      }),
    });
    if (!response.ok) {
      throw new Error("Erreur lors de l'ajout du tag");
    }
    return response;
  } catch (err) {
    throw new Error(`Erreur lors de la mise a jour du projet: ${err}`);
  }
};
const updateEtatProjet = async (id, etat) => {
  try {
    let response = await fetch(`${API_URL}/projet/${id}/etat`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ etat }),
    });
    if (!response.ok) {
      throw new Error("Erreur lors de l'ajout du tag");
    }
    return response;
  } catch (err) {
    throw new Error(`Erreur lors de la mise a jour du projet`);
  }
};

const selectionnerDossier = async (id) => {
  try {
    let response = await fetch(`${API_URL}/projet/${id}/selectionner-dossier`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
    });
    if (!response.ok) {
      throw new Error("Erreur lors de l'ajout du tag");
    }
    return response;
  } catch (err) {
    throw new Error(`Erreur lors de la mise a jour du projet ${err}`);
  }
};
const ouvrirDossier = async (id) => {
  try {
    let response = await fetch(`${API_URL}/projet/${id}/ouvrir-dossier`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
    });
    if (!response.ok) {
      throw new Error("Erreur lors de l'ajout du tag");
    }
    return response;
  } catch (err) {
    throw new Error(`Erreur lors de la mise a jour du projet ${err}`);
  }
};

export {
  createTag,
  createProject,
  getItem,
  deleteItem,
  updateProjet,
  updateEtatProjet,
  selectionnerDossier,
  ouvrirDossier,
};
