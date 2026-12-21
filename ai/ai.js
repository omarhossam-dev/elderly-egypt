
const questionInput = document.querySelector("#question");
const charCount = document.querySelector("#char-count");

const voiceButton = document.querySelector("#voice-button");
const voiceLabel = document.querySelector("#voice-label");
const voiceStatus = document.querySelector("#voice-status");

const askButton = document.querySelector("#ask-button");
const formStatus = document.querySelector("#form-status");

const exampleButtons = document.querySelectorAll(".ai-example");

const MAX_LENGTH = 1500;

// ------------------------------
// Character counter
// ------------------------------

function updateCharacterCount() {
  charCount.textContent = `${questionInput.value.length} / ${MAX_LENGTH}`;
}

questionInput.addEventListener("input", updateCharacterCount);

// ------------------------------
// Example questions
// ------------------------------

exampleButtons.forEach((button) => {
  button.addEventListener("click", () => {
    questionInput.value = button.textContent.trim();

    updateCharacterCount();
    questionInput.focus();

    formStatus.textContent = "";
  });
});

// ------------------------------
// Voice recognition
// ------------------------------

const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

let recognition = null;
let isListening = false;

if (SpeechRecognition) {
  recognition = new SpeechRecognition();

  recognition.lang = "ar-EG";
  recognition.continuous = false;
  recognition.interimResults = true;
  recognition.maxAlternatives = 1;

  recognition.onstart = () => {
    isListening = true;

    voiceButton.classList.add("is-listening");
    voiceLabel.textContent = "استمع إليك الآن...";
    voiceStatus.textContent = "اتكلم براحتك 🎙️";
  };

  recognition.onresult = (event) => {
    let transcript = "";

    for (let i = 0; i < event.results.length; i++) {
      transcript += event.results[i][0].transcript;
    }

    questionInput.value = transcript.slice(0, MAX_LENGTH);
    updateCharacterCount();
  };

  recognition.onerror = (event) => {
    const messages = {
      "not-allowed": "لازم تسمح باستخدام الميكروفون من المتصفح.",
      "no-speech": "ملقيناش كلام. جرب تتكلم تاني.",
      "network": "في مشكلة في الاتصال. جرب مرة تانية.",
      "audio-capture": "مش قادرين نوصل للميكروفون."
    };

    voiceStatus.textContent =
      messages[event.error] || "حصلت مشكلة أثناء التسجيل.";
  };

  recognition.onend = () => {
    isListening = false;

    voiceButton.classList.remove("is-listening");
    voiceLabel.textContent = "اتكلم بدل ما تكتب";
  };

  voiceButton.addEventListener("click", () => {
    if (isListening) {
      recognition.stop();
      return;
    }

    voiceStatus.textContent = "";

    try {
      recognition.start();
    } catch {
      voiceStatus.textContent = "استنى لحظة وجرب تاني.";
    }
  });

} else {
  voiceButton.disabled = true;
  voiceLabel.textContent = "التحدث غير متاح في متصفحك";
  voiceStatus.textContent =
    "تقدر تستخدم الكتابة بدل الصوت.";
}

// ------------------------------
// Prepare the AI prompt
// ------------------------------

function createPrompt(question) {
  return `
أنت مساعد ذكي ودود يساعد كبار السن والمبتدئين في مصر.

أجب عن السؤال التالي وفقاً لهذه التعليمات:

1. استخدم اللهجة المصرية البسيطة والمفهومة.
2. اشرح بهدوء واحترام، بدون سخرية أو تعقيد.
3. استخدم خطوات مرقمة وواضحة.
4. اجعل كل خطوة قصيرة وسهلة التنفيذ.
5. اشرح المصطلحات التقنية بكلمات بسيطة.
6. لا تفترض أن المستخدم لديه خبرة بالتكنولوجيا.
7. إذا كان السؤال غير واضح، اسأل سؤالاً واحداً للتوضيح.
8. لا تخترع روابط أو معلومات رسمية.
9. إذا كان الأمر يحتاج إلى معلومات حديثة، وجّه المستخدم للمصدر الرسمي.
10. في الأمور الطبية أو القانونية أو المالية، وضّح حدود إجابتك وشجّع على الرجوع لمتخصص.
11. لا تطلب كلمات المرور أو أرقام البطاقات أو البيانات الشخصية.
12. كن صبوراً ومشجعاً، واجعل الإجابة سهلة القراءة.

سؤال المستخدم:
${question}

ابدأ الإجابة مباشرة وبأسلوب بسيط.
`.trim();
}

// ------------------------------
// Open ChatGPT
// ------------------------------

askButton.addEventListener("click", () => {
  const question = questionInput.value.trim();

  formStatus.textContent = "";

  if (!question) {
    formStatus.textContent = "اكتب سؤالك الأول 🤍";
    questionInput.focus();
    return;
  }

  if (question.length < 5) {
    formStatus.textContent = "ممكن توضح سؤالك أكتر؟";
    questionInput.focus();
    return;
  }

  if (question.length > MAX_LENGTH) {
    formStatus.textContent = "السؤال طويل جداً. اختصره شوية.";
    return;
  }

  const prompt = createPrompt(question);

  // ChatGPT supports opening a conversation with a prefilled query.
  const chatGPTUrl =
    "https://chatgpt.com/?q=" + encodeURIComponent(prompt);

  // Open directly after the user's click to avoid popup blocking.
  const newTab = window.open(chatGPTUrl, "_blank", "noopener,noreferrer");

  if (!newTab) {
    formStatus.textContent =
      "المتصفح منع فتح الصفحة. اسمح بالنوافذ المنبثقة وجرب تاني.";
    return;
  }

  formStatus.textContent = "بنفتح ChatGPT دلوقتي 🤍";
});
