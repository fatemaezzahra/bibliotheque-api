const API_URL = "http://127.0.0.1:8000/api/livres";

// Récupération des éléments HTML
const livreForm = document.getElementById("livreForm");
const livresTable = document.getElementById("livresTable");
const message = document.getElementById("message");
const livreId = document.getElementById("livreId");
const formTitle = document.getElementById("formTitle");
const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");

// Afficher un message
function showMessage(text, type = "success") {
  message.innerHTML = "";

  const alert = document.createElement("div");
  alert.className = `alert alert-${type}`;
  alert.textContent = text;

  message.appendChild(alert);
}

// Échapper les caractères HTML pour afficher les données en sécurité
function escapeHtml(value) {
  return String(value).replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;",
      })[character],
  );
}

// Récupérer et afficher tous les livres
async function loadLivres() {
  try {
    const response = await fetch(API_URL);
    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Erreur de chargement");
    }

    livresTable.innerHTML = "";

    result.data.forEach((livre) => {
      const row = document.createElement("tr");

      row.innerHTML = `
                <td>${livre.id}</td>
                <td>${escapeHtml(livre.titre)}</td>
                <td>${escapeHtml(livre.auteur)}</td>
                <td>${livre.prix}</td>
                <td>${livre.quantite}</td>
                <td>
                    <button class="btn btn-warning btn-sm action-btn"
                        onclick="editLivre(${livre.id})">
                        Modifier
                    </button>

                    <button class="btn btn-danger btn-sm action-btn"
                        onclick="deleteLivre(${livre.id})">
                        Supprimer
                    </button>
                </td>
            `;

      livresTable.appendChild(row);
    });
  } catch (error) {
    showMessage(
      "Impossible de charger les livres : " + error.message,
      "danger",
    );
  }
}

// Ajouter ou modifier un livre
livreForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  const id = livreId.value;

  const livre = {
    titre: document.getElementById("titre").value.trim(),
    auteur: document.getElementById("auteur").value.trim(),
    prix: Number(document.getElementById("prix").value),
    quantite: Number(document.getElementById("quantite").value),
  };

  const url = id ? `${API_URL}/${id}` : API_URL;
  const method = id ? "PUT" : "POST";

  try {
    const response = await fetch(url, {
      method: method,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(livre),
    });

    const result = await response.json();

    if (!response.ok) {
      const errors = result.errors
        ? Object.values(result.errors).flat().join(" ")
        : result.message;

      throw new Error(errors || "Une erreur est survenue.");
    }

    showMessage(
      id ? "Livre modifié avec succès !" : "Livre ajouté avec succès !",
      "success",
    );

    resetForm();
    loadLivres();
  } catch (error) {
    showMessage(error.message, "danger");
  }
});

// Charger les informations d'un livre dans le formulaire
async function editLivre(id) {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      headers: {
        Accept: "application/json",
      },
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Livre introuvable");
    }

    const livre = result.data;

    livreId.value = livre.id;
    document.getElementById("titre").value = livre.titre;
    document.getElementById("auteur").value = livre.auteur;
    document.getElementById("prix").value = livre.prix;
    document.getElementById("quantite").value = livre.quantite;

    formTitle.textContent = "Modifier un livre";
    submitBtn.textContent = "Enregistrer les modifications";
    cancelBtn.hidden = false;

    window.scrollTo({ top: 0, behavior: "smooth" });
  } catch (error) {
    showMessage(error.message, "danger");
  }
}

// Supprimer un livre
async function deleteLivre(id) {
  const confirmation = confirm("Voulez-vous vraiment supprimer ce livre ?");

  if (!confirmation) {
    return;
  }

  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
      headers: {
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      const result = await response.json();
      throw new Error(result.message || "Erreur de suppression");
    }

    showMessage("Livre supprimé avec succès !", "success");
    loadLivres();
  } catch (error) {
    showMessage(error.message, "danger");
  }
}

// Réinitialiser le formulaire
function resetForm() {
  livreForm.reset();
  livreId.value = "";
  formTitle.textContent = "Ajouter un livre";
  submitBtn.textContent = "Ajouter";
  cancelBtn.hidden = true;
}

// Annuler une modification
cancelBtn.addEventListener("click", resetForm);

// Charger les livres au démarrage
loadLivres();
