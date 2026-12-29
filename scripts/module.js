Hooks.on('preCreateChatMessage', (doc, message, options, userid) => {
  if (message?.flags?.core?.initiativeRoll && message?.flags?.pf2e?.context?.options?.includes("self:type:npc")) {
    return false;
  };
});
