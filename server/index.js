require("dotenv").config();
const port = 3000;
const express = require("express");
const cors = require("cors");
const app = express();
const DB = require("./config/db");
const corsOptions = require("./config/cors");
const { execFile, execFileSync } = require("child_process");
const { json } = require("zod");

app.use(cors(corsOptions));
app.use(express.json());

try {
  DB.connect();
  console.log("Base de données connectée");
} catch (err) {
  console.error("Erreur BD", err);
}

app.get("/eureka/projet", (req, res) => {
  const sql_get_projet = "SELECT * FROM projet ORDER BY date_modification DESC,date_creation ASC";
  DB.query(sql_get_projet, [], (err, result) => {
    if (err) {
      console.error("Erreur DB: ", err);
      res.sendStatus(500);
    } else {
      res.json(result.rows);
    }
  });
});

app.delete("/eureka/projet/:id", (req, res) => {
  const id_projet = req.params.id;
  const sql_del_projet = "DELETE FROM projet WHERE id_projet = $1";
  DB.query(sql_del_projet, [id_projet], (err, result) => {
    if (err) {
      console.error("Erreur DB: ", err);
      res.sendStatus(500);
    } else {
      const sql_del_projet_tag = "DELETE FROM projet_tag WHERE projet_id=$1";
      DB.query(sql_del_projet_tag, [id_projet], (err, result) => {
        if (err) {
          console.error("Erreur DB: ", err);
          res.sendStatus(500);
        } else {
          res.sendStatus(200);
        }
      });
    }
  });
});

app.post("/eureka/projet", (req, res) => {
  const { titre, description, etat, chemin_dossier, notes, tags } = req.body;
  if (!Array.isArray(tags)) {
    res.status(400).json({ err: "Format de tags invalide" });
  } else {
    const sql_insert_projet =
      "INSERT INTO projet(titre,description,etat,chemin_dossier,notes) VALUES($1,$2,$3,$4,$5) RETURNING id_projet";
    DB.query(
      sql_insert_projet,
      [titre, description, etat, chemin_dossier, notes],
      async (err, result) => {
        if (err) {
          console.error("Erreur DB: ", err);
          res.sendStatus(500);
        } else {
          let promesses = [];
          const id_projet = result.rows[0].id_projet
          tags.forEach((t) => {
            const insertion = new Promise(async (resolve, reject) => {
              const sql_insert_tag = `INSERT INTO projet_tag(projet_id,tag_id) VALUES($1,$2)`;
              DB.query(sql_insert_tag, [id_projet, t], (err, result) => {
                if (err) {
                  console.log(err);
                  reject(err);
                } else {
                  resolve(result);
                }
              });
            });
            promesses.push(insertion);
          });

          await Promise.all(promesses).then((filled, rejected) => {
            if (rejected) {
              res.sendStatus(500);
            } else {
              res.sendStatus(200);
            }
          });
        }
      },
    );  
  }
});

app.put("/eureka/projet/:id", (req, res) => {
  const id_projet = req.params.id;
  const { titre, description, etat, chemin_dossier, notes, tags } = req.body;
  const sql_update_projet =
    "UPDATE projet SET titre=$1,description=$2,etat=$3,chemin_dossier=$4,notes=$5 WHERE id_projet=$6";
  DB.query(
    sql_update_projet,
    [titre, description, etat, chemin_dossier, notes, id_projet],
    (err, result) => {
      if (err) {
        console.error("Erreur DB: ", err);
        res.sendStatus(500);
      } else {
        const sql_del_projet_tag =
          "DELETE FROM projet_tag WHERE projet_id = $1";
        DB.query(sql_del_projet_tag, [id_projet], async (err, result) => {
          if (err) {
            console.error("Erreur DB: ", err);
            res.sendStatus(500);
          } else {
            let promesses = [];
            tags.forEach((t) => {
              const insertion = new Promise(async (resolve, reject) => {
                const sql_insert_tag = `INSERT INTO projet_tag(projet_id,tag_id) VALUES($1,$2)`;
                DB.query(sql_insert_tag, [id_projet, t], (err, result) => {
                  if (err) {
                    console.log(err);
                    reject(err);
                  } else {
                    resolve(result);
                  }
                });
              });
              promesses.push(insertion);
            });

            await Promise.all(promesses).then((filled, rejected) => {
              if (rejected) {
                res.sendStatus(500);
              } else {
                res.sendStatus(200);
              }
            });
          }
        });
      }
    },
  );
});

app.put("/eureka/projet/:id/etat", (req, res) => {
  const id_projet = req.params.id;
  const { etat } = req.body;
  const sql_update_etat_projet = "UPDATE projet SET etat=$1 WHERE id_projet=$2";
  DB.query(sql_update_etat_projet, [etat, id_projet], (err, result) => {
    if (err) {
      console.error("Erreur DB: ", err);
      res.sendStatus(500);
    } else {
      res.sendStatus(200);
    }
  });
});

app.post("/eureka/tag", (req, res) => {
  const { libelle } = req.body;
  const sql_insert_tag = "INSERT INTO tag(libelle) VALUES($1) RETURNING id_tag";
  DB.query(sql_insert_tag, [libelle], (err, result) => {
    if (err) {
      console.error("Erreur DB: ", err);
      res.sendStatus(500);
    } else {
      res.status(200).json(result);
    }
  });
});

app.get("/eureka/tag", (req, res) => {
  const sql_get_tag = "SELECT * FROM tag";
  DB.query(sql_get_tag, [], (err, result) => {
    if (err) {
      console.error("Erreur DB: ", err);
      res.sendStatus(500);
    } else {
      res.json(result.rows);
    }
  });
});

app.delete("/eureka/tag/:id", (req, res) => {
  const id_tag = req.params.id;
  const sql_del_tag = "DELETE FROM tag WHERE id_tag = $1 RETURNING libelle";
  DB.query(sql_del_tag, [id_tag], (err, result) => {
    if (err) {
      console.error("Erreur DB: ", err);
      res.sendStatus(500);
    } else {
      const sql_del_projet_tag = "DELETE FROM projet_tag WHERE tag_id=$1";
      DB.query(sql_del_projet_tag, [id_tag], (err, result) => {
        if (err) {
          console.error("Erreur DB: ", err);
          res.sendStatus(500);
        } else {
          res.sendStatus(200);
        }
      });
    }
  });
});

app.get("/eureka/projet_tag", (req, res) => {
  const sql_get_projet_tag =
    "SELECT p.id_projet AS projet_id,t.libelle AS libelle FROM projet p INNER JOIN projet_tag pt ON pt.projet_id=p.id_projet INNER JOIN tag t ON pt.tag_id=t.id_tag ";
  DB.query(sql_get_projet_tag, [], (err, result) => {
    if (err) {
      console.error("Erreur DB: ", err);
      res.sendStatus(500);
    } else {
      res.json(result.rows);
    }
  });
});

app.post("/eureka/projet/:id/ouvrir-dossier", async (req, res) => {
  try {
    if (process.platform !== "win32") {
      return res
        .status(501)
        .json({ error: "Fonctionnalité non supportée sur cette plateforme" });
    }

    const id_projet = req.params.id;
    const result = await DB.query(
      "SELECT chemin_dossier FROM projet WHERE id_projet = $1",
      [id_projet],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Projet non trouvé" });
    }

    const cheminDossier = result.rows[0].chemin_dossier;
    if (!cheminDossier) {
      return res
        .status(400)
        .json({ error: "Aucun dossier associé à ce projet" });
    }

    execFile("explorer", ["/open,", cheminDossier], (error) => {
      if (error) {
        console.error("Error opening folder:", error);
      }
      res.json({ success: true });
    });
  } catch (error) {
    console.error("Error in ouvrir-dossier:", error);
    res.status(500).json({ error: "Erreur lors de l'ouverture du dossier" });
  }
});

app.post("/eureka/projet/:id/selectionner-dossier", async (req, res) => {
  try {
    if (process.platform !== "win32") {
      return res
        .status(501)
        .json({ error: "Fonctionnalité non supportée sur cette plateforme" });
    }

    const id_projet = req.params.id;
    const psScript = `  
      Add-Type -AssemblyName System.Windows.Forms
      $folderBrowser = New-Object System.Windows.Forms.FolderBrowserDialog
      if ($folderBrowser.ShowDialog() -eq 'OK') {
        $folderBrowser.SelectedPath
      }
    `;
    console.time("powershell");
    execFile(
      "powershell",
      [
        "-NoProfile", // ne charge pas $PROFILE (souvent le plus gros gain)
        "-NoLogo", // n'affiche pas la bannière PowerShell
        "-NonInteractive", // pas de prompt interactif, exécution directe
        "-ExecutionPolicy",
        "Bypass", // évite la vérification de policy à chaque lancement
        "-Sta", // mode Single-Threaded Apartment, requis par WinForms, évite un fallback lent
        "-Command",
        psScript,
      ],
      (error, stdout, stderr) => {
        console.timeEnd("powershell");
        console.log({ error, stdout, stderr });
        if (error) {
          console.error("Error selecting folder:", error);
          return res
            .status(500)
            .json({ error: "Erreur lors de la sélection du dossier" });
        }

        const selectedPath = stdout.trim();
        if (!selectedPath) {
          return res.status(400).json({ error: "Aucun dossier sélectionné" });
        }

        // Update database
        DB.query(
          "UPDATE projet SET chemin_dossier = $1 WHERE id_projet = $2",
          [selectedPath, id_projet],
          (err, result) => {
            if (err) {
              console.error("Error updating database:", err);
              return res
                .status(500)
                .json({ error: "Erreur lors de la mise à jour du dossier" });
            }
            if (result.rowCount === 0) {
              return res.status(404).json({ error: "Projet non trouvé" });
            }
            res.json({ chemin_dossier: selectedPath });
          },
        );
      },
    );
  } catch (error) {
    console.error("Error in selectionner-dossier:", error);
    res.status(500).json({ error: "Erreur lors de la sélection du dossier" });
  }
});

app.listen(port, () => {
  console.log(`Serveur lancé sur le port ${port}`);
});
