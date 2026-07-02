const BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

export const apiService = {
  async getQuest(stageId) {
    const res = await fetch(`${BASE_URL}/api/quest/${stageId}`);
    if (!res.ok) throw new Error("Oda verisi çekilemedi.");
    return res.json();
  },

  async checkFlag(stageNumber, flagText) {
    const res = await fetch(`${BASE_URL}/api/flags/check`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ stage_number: stageNumber, flag_text: flagText }),
    });
    return res.json();
  },

  async generateAvatar(fullName) {
    const res = await fetch(`${BASE_URL}/api/avatar/generate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ full_name: fullName }),
    });
    return res.json();
  }
};