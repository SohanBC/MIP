```py

def is_var(term):
    return term[0].islower()

def match(pattern, fact, theta):
    """Match a rule premise against a known fact and update variable bindings."""
    if pattern[0] != fact[0] or len(pattern) != len(fact):
        return None
    theta = theta.copy()
    for p_arg, f_arg in zip(pattern[1:], fact[1:]):
        if is_var(p_arg):
            if p_arg in theta and theta[p_arg] != f_arg:
                return None
            theta[p_arg] = f_arg
        elif p_arg != f_arg:
            return None
    return theta

def solve_premises(premises, kb, theta):
    """Find all variable bindings (theta) that satisfy every premise in the KB."""
    if not premises:
        yield theta
        return
    for fact in kb:
        new_theta = match(premises[0], fact, theta)
        if new_theta is not None:
            yield from solve_premises(premises[1:], kb, new_theta)

def forward_chain(kb, rules, query):
    kb = set(kb)
    step = 1
    while True:
        new_facts = set()
        for premises, conclusion in rules:
            for theta in solve_premises(premises, kb, {}):
                inferred = (conclusion[0], *(theta.get(arg, arg) for arg in conclusion[1:]))
                if inferred not in kb and inferred not in new_facts:
                    new_facts.add(inferred)
                    print(f"Step {step}: Inferred {inferred} with {theta}")
                    if inferred == query:
                        return True
        if not new_facts:
            return False
        kb |= new_facts
        step += 1

# --- Knowledge Base & Rules ---
kb = [
    ("American", "Robert"),
    ("Enemy", "A", "America"),
    ("Owns", "A", "T1"),
    ("Missile", "T1"),
]

rules = [
    ([("Missile", "x")], ("Weapon", "x")),
    ([("Enemy", "x", "America")], ("Hostile", "x")),
    ([("Missile", "x"), ("Owns", "A", "x")], ("Sells", "Robert", "x", "A")),
    (
        [("American", "p"), ("Weapon", "q"), ("Sells", "p", "q", "r"), ("Hostile", "r")],
        ("Criminal", "p"),
    ),
]

query = ("Criminal", "Robert")
print("Proved:", forward_chain(kb, rules, query))


```
