import { useState, useEffect } from "react";

export default function GooseSurveyPreview() {
  const [apples, setApples] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [sending, setSending] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 900);

  const [answers, setAnswers] = useState({
    mood: "",
    officeComfort: "",
    impact: "",
    feedback: "",
    manager: "",
    atmosphere: "",
    voice: "",
    hrMessage: "",
  });

  const totalApples = 7;

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 900);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const gooseMood =
    apples === 0
      ? "Иннокентий смотрит на тебя голодными глазами 🥺"
      : apples === 1
      ? "Ого, первое яблочко! 🍏"
      : apples === 2
      ? "Иннокентий уже оживился ✨"
      : apples === 3
      ? "Кажется, гусь начинает тебе доверять 🪿"
      : apples === 4
      ? "Иннокентий доволен и машет крыльями 💫"
      : apples === 5
      ? "Ещё немного и гусь будет счастлив 🌿"
      : apples === 6
      ? "Иннокентий почти сыт! 🍏"
      : "Иннокентий теперь не голоден и счастлив 💖";

  const feedGoose = () => {
    setApples((prev) => (prev < totalApples ? prev + 1 : prev));

    const apple = document.createElement("div");
    apple.innerHTML = "🍏";
    apple.style.position = "fixed";
    apple.style.left = isMobile ? "45%" : "35%";
    apple.style.top = "50%";
    apple.style.fontSize = isMobile ? "32px" : "48px";
    apple.style.zIndex = "9999";
    apple.style.transition = "all .9s ease";
    document.body.appendChild(apple);

    setTimeout(() => {
      apple.style.transform = isMobile
        ? "translate(120px,-260px) scale(.4)"
        : "translate(600px,-180px) scale(.4)";
      apple.style.opacity = "0";
    }, 50);

    setTimeout(() => apple.remove(), 1000);
  };

  const handleAnswer = (field: string, value: string) => {
    setAnswers((prev) => {
      const isFirstAnswer = !prev[field as keyof typeof prev];
      if (isFirstAnswer) feedGoose();
      return { ...prev, [field]: value };
    });
  };

  const handleTextarea = (value: string) => {
    setAnswers((prev) => {
      const isFirstInput = !prev.hrMessage && value.length > 0;
      if (isFirstInput) feedGoose();
      return { ...prev, hrMessage: value };
    });
  };

  const submitSurvey = async () => {
    const requiredFields = [
      answers.mood,
      answers.officeComfort,
      answers.impact,
      answers.feedback,
      answers.manager,
      answers.atmosphere,
      answers.voice,
    ];

    const isValid = requiredFields.every((item) => item && item.trim() !== "");

    if (!isValid) {
      alert("Пожалуйста, ответь на все вопросы 🍏");
      return;
    }

    setSending(true);

    try {
      await fetch(
        "https://script.google.com/macros/s/AKfycbyRxo_bjF2c0-2eOnmYeXMt2WbNnwoFaPM1TLFSaPG2xiFm63t35OaukaJpjRBuUxkD/exec",
        {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(answers),
        }
      );
      setCompleted(true);
    } catch (error) {
      console.error(error);
      alert("Ошибка отправки");
    } finally {
      setSending(false);
    }
  };

  if (completed) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(135deg,#ffe4f3 0%,#ffffff 45%,#e7ffd9 100%)",
          fontFamily: "Inter, sans-serif",
          padding: "24px",
        }}
      >
        <div
          style={{
            background: "rgba(255,255,255,0.9)",
            padding: isMobile ? "32px" : "60px",
            borderRadius: "48px",
            textAlign: "center",
            maxWidth: "700px",
            boxShadow: "0 20px 60px rgba(0,0,0,0.08)",
          }}
        >
          <div
            style={{
              fontSize: isMobile ? "120px" : "220px",
              marginBottom: "20px",
            }}
          >
            🪿
          </div>
          <h1
            style={{
              fontSize: isMobile ? "40px" : "56px",
              marginBottom: "20px",
            }}
          >
            Спасибо 💖
          </h1>
          <p
            style={{
              fontSize: isMobile ? "22px" : "28px",
              lineHeight: 1.5,
              color: "#555",
            }}
          >
            Иннокентий теперь не голоден
            <br />
            и очень благодарен тебе
            <br />
            за прохождение опроса 🍏
            <br />
            До скорых встреч ✨
          </p>
        </div>
      </div>
    );
  }

  const scaleQuestions = [
    {
      key: "officeComfort",
      title: "Насколько тебе комфортно работать в офисе Москва Спортивная?",
      min: "Совсем не комфортно",
      max: "Очень комфортно",
    },
    {
      key: "impact",
      title:
        "Ты понимаешь, как твоя работа влияет на общий результат компании?",
      min: "Не понимаю влияние",
      max: "Полностью понимаю",
    },
    {
      key: "feedback",
      title: "Хватает ли тебе обратной связи от коллег?",
      min: "Совсем не хватает",
      max: "Полностью хватает",
    },
    {
      key: "manager",
      title: "Насколько тебе комфортно обращаться к руководителю с вопросами?",
      min: "Совсем не комфортно",
      max: "Очень комфортно",
    },
    {
      key: "voice",
      title: "Ты чувствуешь, что твоё мнение слышат?",
      min: "Совсем не чувствую",
      max: "Полностью чувствую",
    },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#ffe4f3 0%,#ffffff 45%,#e7ffd9 100%)",
        fontFamily: "Inter, sans-serif",
        padding: isMobile ? "16px" : "24px",
      }}
    >
      <div
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "minmax(0,1fr) 320px",
          gap: "24px",
        }}
      >
        <div>
          <h1
            style={{
              fontSize: isMobile ? "42px" : "72px",
              lineHeight: 0.9,
              marginBottom: "20px",
              fontWeight: 900,
            }}
          >
            ПУЛЬС
            <br />
            ОФИСА
          </h1>

          <p
            style={{
              fontSize: isMobile ? "18px" : "24px",
              color: "#666",
              marginBottom: "32px",
            }}
          >
            Расскажи, как ты сегодня
            <br />и покорми Иннокентия 🍏
          </p>

          <div style={cardStyle(isMobile)}>
            <h2 style={titleStyle(isMobile)}>🍏 Твое настроение сегодня:</h2>
            <div style={answerStyle(isMobile)}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                {["😤", "😴", "😐", "🙂", "😄"].map((emoji) => (
                  <button
                    key={emoji}
                    onClick={() => handleAnswer("mood", emoji)}
                    style={{
                      ...emojiButton(isMobile),
                      background:
                        answers.mood === emoji ? "#e8f5e9" : "transparent",
                      borderRadius: "12px",
                      transform:
                        answers.mood === emoji ? "scale(1.25)" : "scale(1)",
                      transition: "all 0.15s ease",
                    }}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {scaleQuestions.map((q) => (
            <div key={q.key} style={cardStyle(isMobile)}>
              <h2 style={titleStyle(isMobile)}>🍏 {q.title}</h2>
              <div style={answerStyle(isMobile)}>
                <div style={{ width: "100%" }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: "12px",
                    }}
                  >
                    {[1, 2, 3, 4, 5].map((num) => (
                      <button
                        key={num}
                        onClick={() => handleAnswer(q.key, String(num))}
                        style={{
                          fontSize: isMobile ? "20px" : "24px",
                          fontWeight: 700,
                          border: "none",
                          cursor: "pointer",
                          width: isMobile ? "44px" : "56px",
                          height: isMobile ? "44px" : "56px",
                          borderRadius: "50%",
                          background:
                            answers[q.key as keyof typeof answers] ===
                            String(num)
                              ? "#22c55e"
                              : "#f3f4f6",
                          color:
                            answers[q.key as keyof typeof answers] ===
                            String(num)
                              ? "white"
                              : "#374151",
                          transition: "all 0.15s ease",
                          transform:
                            answers[q.key as keyof typeof answers] ===
                            String(num)
                              ? "scale(1.15)"
                              : "scale(1)",
                        }}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: isMobile ? "11px" : "14px",
                      color: "#777",
                      gap: "12px",
                    }}
                  >
                    <span>{q.min}</span>
                    <span>{q.max}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}

          <div style={cardStyle(isMobile)}>
            <h2 style={titleStyle(isMobile)}>
              🍏 Нравится ли тебе атмосфера в офисе?
            </h2>
            <div style={answerStyle(isMobile)}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                {["😡", "😕", "😐", "🙂", "😍"].map((emoji) => (
                  <button
                    key={emoji}
                    onClick={() => handleAnswer("atmosphere", emoji)}
                    style={{
                      ...emojiButton(isMobile),
                      background:
                        answers.atmosphere === emoji
                          ? "#e8f5e9"
                          : "transparent",
                      borderRadius: "12px",
                      transform:
                        answers.atmosphere === emoji
                          ? "scale(1.25)"
                          : "scale(1)",
                      transition: "all 0.15s ease",
                    }}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div style={cardStyle(isMobile)}>
            <h2 style={titleStyle(isMobile)}>
              🍏 Есть ли что-то, что ты хотел(а) бы донести до HR или РОФ?
              <span
                style={{
                  fontSize: "14px",
                  fontWeight: 400,
                  color: "#999",
                  marginLeft: "8px",
                }}
              >
                необязательно
              </span>
            </h2>
            <div style={answerStyle(isMobile)}>
              <textarea
                value={answers.hrMessage}
                onChange={(e) => handleTextarea(e.target.value)}
                placeholder="Напиши свой ответ здесь..."
                style={{
                  width: "100%",
                  minHeight: "140px",
                  border: "none",
                  outline: "none",
                  resize: "vertical",
                  fontSize: isMobile ? "16px" : "18px",
                  background: "transparent",
                }}
              />
            </div>
          </div>

          <div
            style={{
              textAlign: "center",
              marginTop: "40px",
              paddingBottom: "60px",
            }}
          >
            <button
              onClick={submitSurvey}
              disabled={
                !answers.mood ||
                !answers.officeComfort ||
                !answers.impact ||
                !answers.feedback ||
                !answers.manager ||
                !answers.atmosphere ||
                !answers.voice ||
                sending
              }
              style={{
                background: "#ff00aa",
                color: "white",
                border: "none",
                padding: isMobile ? "18px 28px" : "24px 52px",
                borderRadius: "999px",
                fontSize: isMobile ? "18px" : "24px",
                fontWeight: 700,
                cursor: "pointer",
                width: isMobile ? "100%" : "auto",
                opacity:
                  !answers.mood ||
                  !answers.officeComfort ||
                  !answers.impact ||
                  !answers.feedback ||
                  !answers.manager ||
                  !answers.atmosphere ||
                  !answers.voice
                    ? 0.5
                    : 1,
                transition: "opacity 0.2s ease",
              }}
            >
              {sending
                ? "Отправляем ответы... 🍏"
                : "Поделиться своим мнением ✨"}
            </button>
          </div>
        </div>

        <div
          style={{
            position: isMobile ? "relative" : "sticky",
            top: isMobile ? "0" : "220px",
            height: "fit-content",
            order: isMobile ? -1 : 0,
          }}
        >
          <div
            style={{
              background: "white",
              padding: isMobile ? "14px" : "24px",
              borderRadius: "24px",
              marginBottom: "16px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "10px",
                fontSize: isMobile ? "14px" : "16px",
              }}
            >
              <strong>Сытость Иннокентия</strong>
              <strong>
                {apples}/{totalApples} 🍏
              </strong>
            </div>
            <div
              style={{
                width: "100%",
                height: isMobile ? "12px" : "18px",
                background: "#eee",
                borderRadius: "999px",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${(apples / totalApples) * 100}%`,
                  height: "100%",
                  background: "linear-gradient(90deg,#84cc16,#22c55e)",
                  transition: "width 0.4s ease",
                }}
              />
            </div>
          </div>

          <div
            style={{
              background: "rgba(255,255,255,0.88)",
              padding: isMobile ? "18px" : "32px",
              borderRadius: "32px",
              textAlign: "center",
            }}
          >
            <div
              style={{ fontSize: isMobile ? "90px" : "170px", lineHeight: 1 }}
            >
              🪿
            </div>
            <h2
              style={{
                lineHeight: 1.4,
                fontSize: isMobile ? "18px" : "28px",
                marginTop: "10px",
              }}
            >
              {gooseMood}
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
}

const cardStyle = (isMobile: boolean) => ({
  background: "rgba(255,255,255,0.88)",
  padding: isMobile ? "20px" : "32px",
  borderRadius: "36px",
  marginBottom: "24px",
  backdropFilter: "blur(12px)",
  boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
});

const titleStyle = (isMobile: boolean) => ({
  marginBottom: "24px",
  fontSize: isMobile ? "22px" : "28px",
  lineHeight: 1.3,
});

const answerStyle = (isMobile: boolean) => ({
  background: "white",
  borderRadius: "24px",
  padding: isMobile ? "18px" : "24px",
  boxShadow: "0 6px 16px rgba(0,0,0,0.08)",
});

const emojiButton = (isMobile: boolean) => ({
  fontSize: isMobile ? "34px" : "42px",
  background: "transparent",
  border: "none",
  cursor: "pointer",
});
