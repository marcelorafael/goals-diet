import {
  Box,
  Button,
  TextField,
  Typography,
  Card,
  CardContent,
  Stack
} from "@mui/material";

import { useEffect, useState } from "react";
import { Goal } from "../../domain/Goal";
import { FirebaseGoalRepository } from "../../repositories/firebase/FirebaseGoalRepository";
import { listGoals } from "../../usecases/listGoals";
import { createGoal } from "../../usecases/createGoal";
import { removeGoal } from "../../usecases/removeGoal";
import { getGoalDuration } from "../../services/goalDuration";

const repo = new FirebaseGoalRepository();

export function GoalsPage() {

  const [goals, setGoals] = useState<Goal[]>([]);
  const [title, setTitle] = useState("");
  const [startDate, setStartDate] = useState("");

  async function load() {
    const data = await listGoals(repo);
    setGoals(data);
  }

  useEffect(() => {
    load();
  }, []);

  async function handleCreate() {

    if (!title || !startDate) return;

    await createGoal(repo, {
      title,
      startDate: new Date(startDate + "T00:00:00")
    });

    setTitle("");
    setStartDate("");

    load();
  }

  async function handleRemove(id: string) {
    await removeGoal(repo, id);
    load();
  }

  return (
    <Box py={2}>

      <Typography variant="h6" mb={2}>
        Meus objetivos
      </Typography>

      <Stack spacing={2}>

        <TextField
          label="Objetivo"
          value={title}
          onChange={e => setTitle(e.target.value)}
          fullWidth
        />

        <TextField
          type="date"
          label="Data de início"
          InputLabelProps={{ shrink: true }}
          value={startDate}
          onChange={e => setStartDate(e.target.value)}
          fullWidth
        />

        <Button
          variant="contained"
          onClick={handleCreate}
          fullWidth
        >
          Adicionar
        </Button>

        {goals.map(g => {

          const duration = getGoalDuration(g.startDate);

          return (
            <Card key={g.id}>
              <CardContent>

                <Typography fontWeight="bold">
                  {g.title}
                </Typography>

                <Typography variant="body2">
                  {duration.years} anos,
                  {duration.months} meses,
                  {duration.days} dias
                </Typography>

                <Button
                  size="small"
                  color="error"
                  onClick={() => handleRemove(g.id)}
                >
                  remover
                </Button>

              </CardContent>
            </Card>
          );

        })}

      </Stack>

    </Box>
  );
}
