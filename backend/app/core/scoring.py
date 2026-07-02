def compute_persona(answers: list[int]):
    """
    Gelen cevap skorlarına göre arketip belirler.
    Örnek basit mantık (Geliştirebilirsin):
    """
    total = sum(answers)
    
    # Arketip seçimi
    if total < 10:
        archetype = "shadow"
    elif total < 20:
        archetype = "oracle"
    else:
        archetype = "nomad"
        
    # Seviye ve Aura hesabı
    level = (total % 3) + 1
    auras = ["geo", "glitch", "flow"]
    aura = auras[total % len(auras)]
    
    class Score:
        def __init__(self, arch, lvl, au):
            self.archetype = arch
            self.level = lvl
            self.aura = au
            
    return Score(archetype, level, aura)