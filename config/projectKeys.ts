export const projectKeys = {
  all: ["projects"] as const,

  lists: () => [...projectKeys.all, "list"] as const,

  list: (userId: string, filters: object) =>
    [...projectKeys.lists(), userId, filters] as const,

  boards: () => [...projectKeys.all, "board"] as const,

  board: (userId: string) => [...projectKeys.boards(), userId] as const,
};
