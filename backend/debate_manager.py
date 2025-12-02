from rag_engine import get_retriever
from agents import get_debater_chain, get_moderator_chain, get_judge_chain, PERSONALITIES

class DebateManager:
    def __init__(self):
        self.topic = ""
        self.history = []  # List of message dicts
        self.round = 0
        self.retriever = get_retriever()
        self.status = "IDLE" # IDLE, ACTIVE, FINISHED

    def start_debate(self, topic: str):
        self.topic = topic
        self.round = 1
        self.history = []
        self.status = "ACTIVE"
        
        # Initial Moderator Msg
        chain = get_moderator_chain()
        msg = chain.invoke({"topic": topic, "round": "Round 1: Opening Statements"})
        self.history.append({"role": "Moderator", "content": msg})
        return self.get_state()

    def step(self):
        """Advances the debate by one turn"""
        if self.status != "ACTIVE":
            return self.get_state()

        last_role = self.history[-1]["role"]
        
        # Logic Flow: Moderator -> Debater A -> Debater B -> Judge -> Next Round Moderator
        
        if last_role == "Moderator" or last_role == "Judge":
            # Debater A speaks
            self._run_debater("Debater A")
            
        elif last_role == "Debater A":
            # Debater B speaks
            self._run_debater("Debater B")
            
        elif last_role == "Debater B":
            # Judge evaluates
            self._run_judge()
            self.round += 1
            if self.round > 3:
                self.status = "FINISHED"
            else:
                # Moderator announces next round
                chain = get_moderator_chain()
                round_name = f"Round {self.round}"
                msg = chain.invoke({"topic": self.topic, "round": round_name})
                self.history.append({"role": "Moderator", "content": msg})

        return self.get_state()

    def _run_debater(self, role):
        personality = PERSONALITIES[role]
        # Retrieve context
        docs = self.retriever.invoke(self.topic)
        evidence = "\n".join([d.page_content for d in docs])
        
        # Get recent context
        transcript = "\n".join([f"{m['role']}: {m['content']}" for m in self.history[-3:]])

        chain = get_debater_chain()
        response = chain.invoke({
            "personality": personality,
            "topic": self.topic,
            "round_type": f"Round {self.round}",
            "transcript": transcript,
            "evidence": evidence
        })
        self.history.append({"role": role, "content": response})

    def _run_judge(self):
        # Filter messages from this round
        transcript = "\n".join([f"{m['role']}: {m['content']}" for m in self.history if m['role'] in ['Debater A', 'Debater B']])
        
        chain = get_judge_chain()
        verdict = chain.invoke({
            "topic": self.topic,
            "round": self.round,
            "transcript": transcript
        })
        
        self.history.append({
            "role": "Judge", 
            "content": verdict['reasoning'], 
            "scores": verdict['scores']
        })

    def get_state(self):
        return {
            "topic": self.topic,
            "round": self.round,
            "history": self.history,
            "status": self.status
        }

# Global Instance
manager = DebateManager()