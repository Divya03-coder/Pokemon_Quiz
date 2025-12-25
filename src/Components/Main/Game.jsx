import React, { useEffect, useState } from "react";
import "./game.css";

const TOTAL_POKEMON = 151;
const TOTAL_ROUNDS = 10;

/* =========================
   Helpers
========================= */
const getRandomId = () => Math.floor(Math.random() * TOTAL_POKEMON) + 1;

const generateRoundIds = () => {
  const ids = new Set();
  while (ids.size < 4) ids.add(getRandomId());
  return Array.from(ids);
};

/* =========================
   API (FAST IMAGES)
========================= */
const fetchPokemonBatch = async (ids) => {
  const data = await Promise.all(
    ids.map((id) =>
      fetch(`https://pokeapi.co/api/v2/pokemon/${id}`).then((r) => r.json())
    )
  );

  return data.map((p) => ({
    id: p.id,
    name: p.name,
    // ✅ FAST + HIGH QUALITY
    image: p.sprites.other.home.front_default,
  }));
};

/* =========================
   Local Storage
========================= */
const STORAGE_KEY = "quizmon-game";

const loadGameState = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const saveGameState = (state) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
};

const clearGameState = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {}
};

/* =========================
   State Factory
========================= */
const createEmptyState = () => ({
  round: 1,
  score: 0,
  options: [],
  correctIndex: null,
  selectedIndex: null,
  loading: true,
  gameOver: false,
});

/* =========================
   Game Component
========================= */
const Game = () => {
  const [state, setState] = useState(() => {
    const saved = loadGameState();
    return saved ? { ...saved, loading: false } : createEmptyState();
  });

  const [imageLoaded, setImageLoaded] = useState(false);

  /* Initial load */
  useEffect(() => {
    if (!state.options.length && !state.gameOver) {
      prepareRound(state.round, state.score);
    }
    // eslint-disable-next-line
  }, []);

  /* Persist state */
  useEffect(() => {
    if (!state.loading) {
      const { loading, ...persistable } = state;
      saveGameState(persistable);
    }
  }, [state]);

  /* Reset image fade per round */
  useEffect(() => {
    setImageLoaded(false);
  }, [state.correctIndex]);

  /* =========================
     Prepare Round
  ========================= */
  const prepareRound = async (round, score) => {
    setState((p) => ({ ...p, loading: true }));

    try {
      const pokemons = await fetchPokemonBatch(generateRoundIds());
      const correctIndex = Math.floor(Math.random() * 4);

      setState({
        round,
        score,
        options: pokemons,
        correctIndex,
        selectedIndex: null,
        loading: false,
        gameOver: false,
      });
    } catch {
      setState((p) => ({ ...p, loading: false }));
    }
  };

  /* =========================
     Handlers
  ========================= */
  const handleSelect = (index) => {
    if (state.selectedIndex !== null || state.loading) return;

    const isCorrect = index === state.correctIndex;
    setState((p) => ({
      ...p,
      selectedIndex: index,
      score: isCorrect ? p.score + 1 : p.score,
    }));
  };

  const handleNext = () => {
    if (state.round >= TOTAL_ROUNDS) {
      setState((p) => ({ ...p, gameOver: true }));
    } else {
      prepareRound(state.round + 1, state.score);
    }
  };

  const handlePlayAgain = () => {
    clearGameState();
    setState(createEmptyState());
    prepareRound(1, 0);
  };

  const { round, score, options, correctIndex, selectedIndex, loading, gameOver } =
    state;

  const correctPokemon = options[correctIndex];

  /* =========================
     Render
  ========================= */
  return (
    <div className="wrapper">
      <div className="card">
        {!gameOver ? (
          <>
            <div className="headerRow">
              <div className="title">Who's that Pokémon?</div>
              <div className="meta">
                Round {round}/{TOTAL_ROUNDS}
              </div>
            </div>

            {loading || !correctPokemon ? (
              <div className="loader">Loading next Pokémon...</div>
            ) : (
              <>
                <div className="imageWrapper">
                  <img
                    src={correctPokemon.image}
                    alt={correctPokemon.name}
                    className={`image ${imageLoaded ? "fadeIn" : ""}`}
                    onLoad={() => setImageLoaded(true)}
                  />
                </div>

                <div className="optionsGrid">
                  {options.map((opt, idx) => {
                    let cls = "";
                    if (selectedIndex !== null) {
                      if (idx === correctIndex) cls = "correct";
                      else if (idx === selectedIndex) cls = "incorrect";
                    }

                    return (
                      <button
                        key={opt.id}
                        className={`optionBtn ${cls}`}
                        disabled={selectedIndex !== null}
                        onClick={() => handleSelect(idx)}
                      >
                        {opt.name}
                      </button>
                    );
                  })}
                </div>

                <div className="footerRow">
                  <div className="score">Score: {score}</div>
                  <button
                    className="nextBtn"
                    onClick={handleNext}
                    disabled={selectedIndex === null}
                  >
                    {round === TOTAL_ROUNDS ? "Finish Game" : "Next Question"}
                  </button>
                </div>
              </>
            )}
          </>
        ) : (
          <div className="summary">
            <div className="summaryTitle">Game Over!</div>
            <div className="summaryScore">
              You scored {score}/{TOTAL_ROUNDS}
            </div>
            <button className="playAgainBtn" onClick={handlePlayAgain}>
              Play Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Game;
