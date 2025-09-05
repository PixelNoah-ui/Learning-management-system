import { Document, Query } from "mongoose";
interface QueryString {
  pages?: string;
  sort?: string;
  [key: string]: any;
}
export class ApiFeature<T extends Document> {
  public query: Query<T[], T>;
  public queryString: QueryString;
  constructor(query: Query<T[], T>, queryString: QueryString) {
    this.query = query;
    this.queryString = queryString;
  }

  filter() {
    const queryObj = { ...this.queryString };
    const excludeQuery = ["page", "sort"];
    excludeQuery.forEach((el) => delete queryObj[el]);
    for (const key in queryObj) {
      if (Array.isArray(queryObj[key])) {
        queryObj[key] = { $in: queryObj[key] }; // MongoDB $in operator
      }
    }
    this.query = this.query.find(queryObj);
    return this;
  }

  sort() {
    if (this.queryString.sort) {
      const sortBy = this.queryString.sort.split(",").join(" ");
      this.query = this.query.sort(sortBy);
    }
    return this;
  }

  pagination(): this {
    const limit = 12;
    const page = parseInt(this.queryString.pages || "1", 10);
    const skip = (page - 1) * limit;

    this.query = this.query.skip(skip).limit(limit);
    return this;
  }
}
