import { PlayerModel } from "../models/player-model";
import { StatisticsModel } from "../models/statistics-model";

const database: PlayerModel[] = [
  {
    id: 1,
    name: "Vinícius Júnior",
    club: "Real Madrid",
    nationality: "Brazil",
    position: "Forward",
    statistics: {
      Overall: 91,
      Pace: 95,
      Shooting: 84,
      Passing: 81,
      Dribbling: 92,
      Defending: 34,
      Physical: 70,
    },
  },
  {
    id: 2,
    name: "Jude Bellingham",
    club: "Real Madrid",
    nationality: "England",
    position: "Midfielder",
    statistics: {
      Overall: 90,
      Pace: 82,
      Shooting: 83,
      Passing: 85,
      Dribbling: 88,
      Defending: 80,
      Physical: 84,
    },
  },
  {
    id: 3,
    name: "Harry Kane",
    club: "Bayern Munich",
    nationality: "England",
    position: "Forward",
    statistics: {
      Overall: 90,
      Pace: 69,
      Shooting: 93,
      Passing: 87,
      Dribbling: 83,
      Defending: 49,
      Physical: 83,
    },
  },
  {
    id: 4,
    name: "Rodri",
    club: "Manchester City",
    nationality: "Spain",
    position: "Midfielder",
    statistics: {
      Overall: 91,
      Pace: 66,
      Shooting: 75,
      Passing: 86,
      Dribbling: 80,
      Defending: 89,
      Physical: 85,
    },
  },
  {
    id: 5,
    name: "Federico Valverde",
    club: "Real Madrid",
    nationality: "Uruguay",
    position: "Midfielder",
    statistics: {
      Overall: 88,
      Pace: 88,
      Shooting: 82,
      Passing: 84,
      Dribbling: 84,
      Defending: 80,
      Physical: 82,
    },
  },
  {
    id: 6,
    name: "Bukayo Saka",
    club: "Arsenal",
    nationality: "England",
    position: "Forward",
    statistics: {
      Overall: 87,
      Pace: 86,
      Shooting: 82,
      Passing: 81,
      Dribbling: 88,
      Defending: 45,
      Physical: 70,
    },
  },
  {
    id: 7,
    name: "Bernardo Silva",
    club: "Manchester City",
    nationality: "Portugal",
    position: "Midfielder",
    statistics: {
      Overall: 88,
      Pace: 77,
      Shooting: 78,
      Passing: 86,
      Dribbling: 92,
      Defending: 70,
      Physical: 69,
    },
  },
  {
    id: 8,
    name: "Antoine Griezmann",
    club: "Atletico Madrid",
    nationality: "France",
    position: "Forward",
    statistics: {
      Overall: 88,
      Pace: 80,
      Shooting: 88,
      Passing: 87,
      Dribbling: 88,
      Defending: 52,
      Physical: 72,
    },
  },
  {
    id: 9,
    name: "Florian Wirtz",
    club: "Bayer Leverkusen",
    nationality: "Germany",
    position: "Midfielder",
    statistics: {
      Overall: 87,
      Pace: 81,
      Shooting: 79,
      Passing: 86,
      Dribbling: 89,
      Defending: 50,
      Physical: 64,
    },
  },
  {
    id: 10,
    name: "Phil Foden",
    club: "Manchester City",
    nationality: "England",
    position: "Forward",
    statistics: {
      Overall: 88,
      Pace: 86,
      Shooting: 82,
      Passing: 85,
      Dribbling: 90,
      Defending: 56,
      Physical: 65,
    },
  },
  {
    id: 11,
    name: "Rafael Leão",
    club: "AC Milan",
    nationality: "Portugal",
    position: "Forward",
    statistics: {
      Overall: 86,
      Pace: 93,
      Shooting: 79,
      Passing: 76,
      Dribbling: 88,
      Defending: 27,
      Physical: 77,
    },
  },
  {
    id: 12,
    name: "Rúben Dias",
    club: "Manchester City",
    nationality: "Portugal",
    position: "Defender",
    statistics: {
      Overall: 89,
      Pace: 62,
      Shooting: 39,
      Passing: 66,
      Dribbling: 64,
      Defending: 89,
      Physical: 87,
    },
  },
  {
    id: 13,
    name: "Lamine Yamal",
    club: "Barcelona",
    nationality: "Spain",
    position: "Forward",
    statistics: {
      Overall: 81,
      Pace: 82,
      Shooting: 75,
      Passing: 78,
      Dribbling: 84,
      Defending: 23,
      Physical: 52,
    },
  },
  {
    id: 14,
    name: "William Saliba",
    club: "Arsenal",
    nationality: "France",
    position: "Defender",
    statistics: {
      Overall: 85,
      Pace: 82,
      Shooting: 30,
      Passing: 69,
      Dribbling: 71,
      Defending: 86,
      Physical: 82,
    },
  },
  {
    id: 15,
    name: "Thibaut Courtois",
    club: "Real Madrid",
    nationality: "Belgium",
    position: "Goalkeeper",
    statistics: {
      Overall: 90,
      Pace: 85,
      Shooting: 89,
      Passing: 76,
      Dribbling: 45,
      Defending: 90,
      Physical: 89,
    },
  },
  {
    id: 16,
    name: "Bruno Fernandes",
    club: "Manchester United",
    nationality: "Portugal",
    position: "Midfielder",
    statistics: {
      Overall: 88,
      Pace: 71,
      Shooting: 86,
      Passing: 90,
      Dribbling: 83,
      Defending: 69,
      Physical: 77,
    },
  },
  {
    id: 17,
    name: "Khvicha Kvaratskhelia",
    club: "Napoli",
    nationality: "Georgia",
    position: "Forward",
    statistics: {
      Overall: 86,
      Pace: 84,
      Shooting: 80,
      Passing: 81,
      Dribbling: 88,
      Defending: 41,
      Physical: 70,
    },
  },
  {
    id: 18,
    name: "Lautaro Martínez",
    club: "Inter Milan",
    nationality: "Argentina",
    position: "Forward",
    statistics: {
      Overall: 87,
      Pace: 80,
      Shooting: 86,
      Passing: 73,
      Dribbling: 84,
      Defending: 48,
      Physical: 85,
    },
  },
  {
    id: 19,
    name: "Pedri",
    club: "Barcelona",
    nationality: "Spain",
    position: "Midfielder",
    statistics: {
      Overall: 86,
      Pace: 78,
      Shooting: 69,
      Passing: 88,
      Dribbling: 88,
      Defending: 72,
      Physical: 64,
    },
  },
];

export const findAllPlayers = async (): Promise<PlayerModel[]> => {
  return database;
};

export const findPlayerById = async (
  id: number
): Promise<PlayerModel | undefined> => {
  return database.find((player) => player.id === id);
};

export const insertPlayer = async (player: PlayerModel) => {
  database.push(player);
};

export const deleteOnePlayer = async (id: number) => {
  const index = database.findIndex((p) => p.id === id);

  if (index !== -1) {
    database.splice(index, 1);
    return true;
  }

  return false;
};

export const findAndModifyPlayer = async (
  id: number,
  statistics: StatisticsModel
): Promise<PlayerModel> => {
  const playerIndex = database.findIndex((player) => player.id === id);

  if (playerIndex !== -1) {
    database[playerIndex].statistics = statistics;
  }

  return database[playerIndex];
};