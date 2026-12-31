// Each block gets its own JS names so a shadowing initializer can still
// read the outer binding. Standalone compileExpression uses plain sets.
export class TemplateBindings extends Set<string> {
  constructor(
    private readonly id: number,
    private readonly parent?: TemplateBindings,
  ) {
    super();
  }

  bind(name: string): string {
    this.add(name);
    return this.resolve(name)!;
  }

  resolve(name: string): string | undefined {
    return this.has(name) ? `__tauLocal${this.id}_${name}` : this.parent?.resolve(name);
  }
}
