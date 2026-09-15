import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, Sparkles } from 'lucide-react';

const PRESET_RESPONSES = [
  {
    keywords: ['inscript', 'admiss', 'dossier', 'postul', 'candidat', 'inscrire'],
    response:
      "Les inscriptions pour l'année scolaire 2026-2027 sont ouvertes du 15 mai au 30 juillet. Le dossier comprend un extrait de naissance, les bulletins de l'année précédente, 4 photos d'identité et la fiche d'inscription disponible au secrétariat ou téléchargeable sur notre portail."
  },
  {
    keywords: ['frais', 'tarif', 'prix', 'cout', 'coût', 'paiement', 'scolarité', 'tranche', 'dinars', 'dt'],
    response:
      "Les frais de scolarité sont payables par trimestre ou annuellement : 1 200 DT / trimestre pour la 7ème année, 1 300 DT pour la 8ème année et 1 450 DT pour la 9ème année (préparation concours incluse). Des facilités de paiement échelonné sont disponibles sur demande."
  },
  {
    keywords: ['horaire', 'heure', 'temps', 'emploi', 'samedi', 'mercredi', 'fermeture', 'ouvert'],
    response:
      "Les cours ont lieu du lundi au vendredi de 08h00 à 17h00 avec une pause méridienne de 12h30 à 14h00. Le mercredi après-midi et le samedi matin (08h30 - 12h30) sont réservés aux clubs périscolaires, à l'informatique et aux séances de soutien."
  },
  {
    keywords: ['contact', 'adresse', 'tel', 'tél', 'telephone', 'téléphone', 'mail', 'email', 'ou', 'où', 'localis', 'situe', 'tunis', 'menzah'],
    response:
      "Nous sommes situés au 15 Avenue Habib Bourguiba, Menzah 6, Tunis. Vous pouvez nous joindre par téléphone au +216 71 234 567 / +216 98 123 456 ou par courriel à contact@college-excellence.tn."
  },
  {
    keywords: ['programme', 'matiere', 'matière', 'cours', '7ème', '8ème', '9ème', '7eme', '8eme', '9eme', 'pilote', 'concours', 'brevet'],
    response:
      "Nous dispensons le programme officiel du Ministère de l'Éducation tunisien (Arabe, Français, Anglais, Mathématiques, Sciences Physiques, SVT, Informatique, Histoire-Géo, etc.) enrichi d'ateliers scientifiques et d'une préparation intensive au concours d'accès aux lycées pilotes."
  },
  {
    keywords: ['note', 'bulletin', 'trimestre', 'espace', 'connexion', 'portail', 'parent', 'eleve', 'élève', 'suivi'],
    response:
      "Vous pouvez accéder à l'Espace Numérique en cliquant sur 'Espace Parent/Élève' ou sur 'Connexion'. Vous y consulterez les notes sur 20 par matière, les coefficients, les moyennes trimestrielles, l'assiduité et les remarques des professeurs."
  },
  {
    keywords: ['bonjour', 'salut', 'bonsoir', 'hello', 'aslema', 'ahla', 'coucou'],
    response:
      "Bonjour ! Je suis l'assistant virtuel du Collège Privé Excellence. En quoi puis-je vous aider aujourd'hui ? Vous pouvez me poser vos questions sur la rentrée, les programmes ou les démarches administratives."
  }
];

const QUICK_SUGGESTIONS = [
  "Inscriptions 2026-2027",
  "Frais de scolarité",
  "Horaires des cours",
  "Programmes 7e - 9e",
  "Coordonnées & Accès"
];

const DEFAULT_RESPONSE =
  "Je vous recommande de contacter notre administration pour plus de détails. Notre équipe se fera un plaisir de vous renseigner au +216 71 234 567 ou par email à contact@college-excellence.tn.";

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: "Bonjour et bienvenue au Collège Privé Excellence ! 👋 Je suis votre assistant virtuel. Comment puis-je vous aider aujourd'hui ?",
      time: 'À l’instant'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isTyping, isOpen]);

  const findBotAnswer = (userInput) => {
    const normalized = userInput.toLowerCase();
    for (const item of PRESET_RESPONSES) {
      if (item.keywords.some((kw) => normalized.includes(kw))) {
        return item.response;
      }
    }
    return DEFAULT_RESPONSE;
  };

  const handleSendMessage = (textToSend) => {
    const text = textToSend || inputValue;
    if (!text.trim() || isTyping) return;

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: text.trim(),
      time: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    // Simulate 1 second bot response
    setTimeout(() => {
      const botReply = {
        id: Date.now() + 1,
        sender: 'bot',
        text: findBotAnswer(text),
        time: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, botReply]);
      setIsTyping(false);
    }, 1000);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      {/* Chat Window */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Assistant IA Excellence"
          className="w-[350px] sm:w-[390px] h-[520px] max-h-[82vh] bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden mb-4 transition-all duration-300"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 text-white px-4 py-3.5 flex items-center justify-between shadow-md">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-amber-500/20 border border-amber-400 flex items-center justify-center text-amber-300 shadow-inner">
                  <Bot className="w-6 h-6" />
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-blue-900 rounded-full"></span>
              </div>
              <div>
                <h3 className="font-semibold text-sm leading-tight flex items-center gap-1.5">
                  Assistant IA - Excellence
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                </h3>
                <p className="text-xs text-blue-200">En ligne • Collège Privé Excellence</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-lg text-blue-200 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Fermer le chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Suggestions Bar */}
          <div className="bg-slate-50 border-b border-slate-200 px-3 py-2 overflow-x-auto flex items-center gap-1.5">
            {QUICK_SUGGESTIONS.map((item, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSendMessage(item)}
                className="text-xs whitespace-nowrap bg-white border border-slate-200 text-slate-700 hover:border-blue-500 hover:text-blue-600 px-2.5 py-1 rounded-full shadow-xs transition-all hover:shadow cursor-pointer"
              >
                {item}
              </button>
            ))}
          </div>

          {/* Message Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-gradient-to-b from-slate-50/50 to-white">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed shadow-xs ${
                    msg.sender === 'user'
                      ? 'bg-blue-700 text-white rounded-br-xs'
                      : 'bg-slate-100 text-slate-800 border border-slate-200/80 rounded-bl-xs'
                  }`}
                >
                  {msg.text}
                </div>
                <span className="text-[10px] text-slate-400 mt-1 px-1">
                  {msg.sender === 'bot' ? 'Assistant • ' : 'Vous • '}
                  {msg.time}
                </span>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-start gap-2">
                <div className="bg-slate-100 border border-slate-200 rounded-2xl rounded-bl-xs px-4 py-3 shadow-xs">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-blue-600 animate-bounce"></span>
                    <span
                      className="w-2 h-2 rounded-full bg-blue-600 animate-bounce"
                      style={{ animationDelay: '0.2s' }}
                    ></span>
                    <span
                      className="w-2 h-2 rounded-full bg-blue-600 animate-bounce"
                      style={{ animationDelay: '0.4s' }}
                    ></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input & Send Form */}
          <div className="p-3 bg-white border-t border-slate-200">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Posez votre question sur le collège..."
                className="flex-1 bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
              />
              <button
                type="submit"
                disabled={!inputValue.trim() || isTyping}
                className="p-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 active:bg-blue-900 disabled:opacity-40 disabled:cursor-not-allowed text-white transition-colors shadow-sm flex items-center justify-center cursor-pointer"
                aria-label="Envoyer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
            <div className="text-center mt-1.5">
              <span className="text-[10px] text-slate-400">
                Collège Privé Excellence • Réponse instantanée
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Floating Button */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-tr from-blue-900 via-blue-700 to-blue-600 text-white shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-200 border-2 border-white/20 cursor-pointer"
        aria-label={isOpen ? 'Fermer le chat' : 'Ouvrir le chat'}
      >
        {isOpen ? (
          <X className="w-6 h-6 transition-transform group-hover:rotate-90 duration-200" />
        ) : (
          <>
            <MessageCircle className="w-7 h-7" />
            <span className="absolute -top-1 -right-1 flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-4 w-4 bg-amber-500 text-[10px] font-bold text-white items-center justify-center">
                1
              </span>
            </span>
          </>
        )}
      </button>
    </div>
  );
}
