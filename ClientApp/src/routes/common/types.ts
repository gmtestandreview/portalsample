export interface ReportingAndTrademarkProps {
  summary?: Summary;
  headerTitle: string;
}

export interface Summary {
  name: string;
  isSummary: boolean;
}

export interface CertificationSummaryProps {
  isCertificationSubmitted?: boolean;
}

export class Guid {
  public static readonly validator =
    /^[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}$/i;

  public static readonly EMPTY = '00000000-0000-0000-0000-000000000000';

  public static isGuid(guid: string | Guid): boolean {
    const value = guid.toString();
    return (
      Boolean(guid) && (guid instanceof Guid || Guid.validator.test(value))
    );
  }

  public static create(): Guid {
    return new Guid(
      [Guid.gen(2), Guid.gen(1), Guid.gen(1), Guid.gen(1), Guid.gen(3)].join(
        '-',
      ),
    );
  }

  public static createEmpty(): Guid {
    return new Guid('emptyguid');
  }

  public static parse(guid: string): Guid {
    return new Guid(guid);
  }

  public static raw(): string {
    return [
      Guid.gen(2),
      Guid.gen(1),
      Guid.gen(1),
      Guid.gen(1),
      Guid.gen(3),
    ].join('-');
  }

  private static gen(count: number): string {
    let out = '';

    for (let i = 0; i < count; i++) {
      out += Math.trunc((1 + Math.random()) * 0x10000)
        .toString(16)
        .substring(1);
    }

    return out;
  }

  private readonly value: string;

  private constructor(guid: string) {
    if (!guid) {
      throw new TypeError("Invalid argument; 'value' has no value.");
    }

    this.value = Guid.EMPTY;

    if (Guid.isGuid(guid)) {
      this.value = guid;
    }
  }

  public equals(other: Guid): boolean {
    return Guid.isGuid(other) && this.value === other.toString();
  }

  public isEmpty(): boolean {
    return this.value === Guid.EMPTY;
  }

  public toString(): string {
    return this.value;
  }

  public toJSON(): { value: string } {
    return { value: this.value };
  }
}
