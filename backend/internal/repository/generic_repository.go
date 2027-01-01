package repository

import (
	"database/sql"
	"errors"

	"gorm.io/gorm"

	"fcxweb/backend/internal/models"
)

// DB is the repository-owned database handle. Controllers receive it through
// the service layer and interact with TableQuery/DB methods only, keeping
// gorm and SQL access inside the repository package.
type DB struct {
	raw *gorm.DB
}

// OpenDB returns a thin repository wrapper around the shared gorm handle.
// It returns nil when the database has not been initialized.
func OpenDB() *DB {
	raw := models.EnsureDB()
	if raw == nil {
		return nil
	}
	return &DB{raw: raw}
}

// Available reports whether the underlying connection is usable.
func (d *DB) Available() bool { return d != nil && d.raw != nil }

// Gorm exposes the raw gorm handle for repository-internal helpers only.
func (d *DB) Gorm() *gorm.DB {
	if d == nil {
		return nil
	}
	return d.raw
}

// TableQuery is a small query builder wrapping gorm.DB. It deliberately uses
// repository vocabulary instead of leaking gorm method names to controllers.
type TableQuery struct {
	tx           *gorm.DB
	Error        error
	RowsAffected int64
}

func emptyQuery(err error) *TableQuery {
	return &TableQuery{Error: err}
}

var errDBNotReady = errors.New("数据库未初始化")

func (q *TableQuery) derive(tx *gorm.DB) *TableQuery {
	nq := &TableQuery{tx: tx}
	if tx != nil {
		nq.Error = tx.Error
		nq.RowsAffected = tx.RowsAffected
	} else if q != nil && q.Error != nil {
		nq.Error = q.Error
	} else {
		nq.Error = errDBNotReady
	}
	return nq
}

func (q *TableQuery) base() (*gorm.DB, *TableQuery) {
	if q == nil || q.tx == nil {
		return nil, emptyQuery(errDBNotReady)
	}
	return q.tx, nil
}

// From starts a table-scoped query.
func (d *DB) From(table string) *TableQuery {
	if d == nil || d.raw == nil {
		return emptyQuery(errDBNotReady)
	}
	return (&TableQuery{}).derive(d.raw.Table(table))
}

// Object sets the model/table for the query from a Go value.
func (d *DB) Object(value interface{}) *TableQuery {
	if d == nil || d.raw == nil {
		return emptyQuery(errDBNotReady)
	}
	return (&TableQuery{}).derive(d.raw.Model(value))
}

// Filter adds a raw WHERE condition (used when no table/model was set first).
func (d *DB) Filter(query interface{}, args ...interface{}) *TableQuery {
	if d == nil || d.raw == nil {
		return emptyQuery(errDBNotReady)
	}
	return (&TableQuery{}).derive(d.raw.Where(query, args...))
}

// Sort orders a query without an explicit table.
func (d *DB) Sort(order interface{}) *TableQuery {
	if d == nil || d.raw == nil {
		return emptyQuery(errDBNotReady)
	}
	return (&TableQuery{}).derive(d.raw.Order(order))
}

// RawQuery creates a raw SQL query whose results can be read/iterated.
func (d *DB) RawQuery(rawSQL string, args ...interface{}) *TableQuery {
	if d == nil || d.raw == nil {
		return emptyQuery(errDBNotReady)
	}
	return (&TableQuery{}).derive(d.raw.Raw(rawSQL, args...))
}

// Insert persists a row/value.
func (d *DB) Insert(value interface{}) *TableQuery {
	if d == nil || d.raw == nil {
		return emptyQuery(errDBNotReady)
	}
	return (&TableQuery{}).derive(d.raw.Create(value))
}

// ---------------------------------------------------------------------------
// TableQuery chain methods
// ---------------------------------------------------------------------------

func (q *TableQuery) From(table string) *TableQuery {
	tx, bad := q.base()
	if bad != nil {
		return bad
	}
	return q.derive(tx.Table(table))
}

func (q *TableQuery) Object(value interface{}) *TableQuery {
	tx, bad := q.base()
	if bad != nil {
		return bad
	}
	return q.derive(tx.Model(value))
}

func (q *TableQuery) Filter(query interface{}, args ...interface{}) *TableQuery {
	tx, bad := q.base()
	if bad != nil {
		return bad
	}
	return q.derive(tx.Where(query, args...))
}

func (q *TableQuery) Sort(order interface{}) *TableQuery {
	tx, bad := q.base()
	if bad != nil {
		return bad
	}
	return q.derive(tx.Order(order))
}

func (q *TableQuery) LimitN(n int) *TableQuery {
	tx, bad := q.base()
	if bad != nil {
		return bad
	}
	return q.derive(tx.Limit(n))
}

func (q *TableQuery) Skip(n int) *TableQuery {
	tx, bad := q.base()
	if bad != nil {
		return bad
	}
	return q.derive(tx.Offset(n))
}

func (q *TableQuery) Columns(columns ...string) *TableQuery {
	tx, bad := q.base()
	if bad != nil {
		return bad
	}
	return q.derive(tx.Select(columns))
}

func (q *TableQuery) GroupBy(column string) *TableQuery {
	tx, bad := q.base()
	if bad != nil {
		return bad
	}
	return q.derive(tx.Group(column))
}

func (q *TableQuery) DistinctBy(columns ...string) *TableQuery {
	tx, bad := q.base()
	if bad != nil {
		return bad
	}
	return q.derive(tx.Distinct(columns))
}

func (q *TableQuery) JoinWith(query string, args ...interface{}) *TableQuery {
	tx, bad := q.base()
	if bad != nil {
		return bad
	}
	return q.derive(tx.Joins(query, args...))
}

// ---------------------------------------------------------------------------
// TableQuery execution methods
// ---------------------------------------------------------------------------

func (q *TableQuery) All(dest interface{}) *TableQuery {
	tx, bad := q.base()
	if bad != nil {
		return bad
	}
	tx = tx.Find(dest)
	return q.derive(tx)
}

func (q *TableQuery) One(dest interface{}) *TableQuery {
	tx, bad := q.base()
	if bad != nil {
		return bad
	}
	tx = tx.Take(dest)
	return q.derive(tx)
}

func (q *TableQuery) FirstOne(dest interface{}) *TableQuery {
	tx, bad := q.base()
	if bad != nil {
		return bad
	}
	tx = tx.First(dest)
	return q.derive(tx)
}

func (q *TableQuery) Total(count *int64) *TableQuery {
	tx, bad := q.base()
	if bad != nil {
		return bad
	}
	tx = tx.Count(count)
	return q.derive(tx)
}

func (q *TableQuery) Read(dest interface{}) *TableQuery {
	tx, bad := q.base()
	if bad != nil {
		return bad
	}
	tx = tx.Scan(dest)
	return q.derive(tx)
}

func (q *TableQuery) Values(column string, dest interface{}) *TableQuery {
	tx, bad := q.base()
	if bad != nil {
		return bad
	}
	tx = tx.Pluck(column, dest)
	return q.derive(tx)
}

func (q *TableQuery) Insert(value interface{}) *TableQuery {
	tx, bad := q.base()
	if bad != nil {
		return bad
	}
	tx = tx.Create(value)
	return q.derive(tx)
}

func (q *TableQuery) Modify(values interface{}) *TableQuery {
	tx, bad := q.base()
	if bad != nil {
		return bad
	}
	tx = tx.Updates(values)
	return q.derive(tx)
}

func (q *TableQuery) Change(column string, value interface{}) *TableQuery {
	tx, bad := q.base()
	if bad != nil {
		return bad
	}
	tx = tx.Update(column, value)
	return q.derive(tx)
}

func (q *TableQuery) Remove(value interface{}) *TableQuery {
	tx, bad := q.base()
	if bad != nil {
		return bad
	}
	tx = tx.Delete(value)
	return q.derive(tx)
}

// Cursor returns a forward-only row iterator.
func (q *TableQuery) Cursor() (*Cursor, error) {
	tx, bad := q.base()
	if bad != nil {
		return nil, bad.Error
	}
	rows, err := tx.Rows()
	if err != nil {
		q.Error = err
		return nil, err
	}
	return &Cursor{rows: rows}, nil
}

// Cursor wraps sql.Rows for safe iteration without exposing database/sql.
type Cursor struct {
	rows *sql.Rows
}

func (c *Cursor) Next() bool {
	return c != nil && c.rows != nil && c.rows.Next()
}

func (c *Cursor) Read(dest ...interface{}) error {
	if c == nil || c.rows == nil {
		return errors.New("结果集已关闭")
	}
	return c.rows.Scan(dest...)
}

func (c *Cursor) Columns() ([]string, error) {
	if c == nil || c.rows == nil {
		return nil, errors.New("结果集已关闭")
	}
	return c.rows.Columns()
}

func (c *Cursor) Close() error {
	if c == nil || c.rows == nil {
		return nil
	}
	return c.rows.Close()
}

// ---------------------------------------------------------------------------
// Generic data access helpers
// ---------------------------------------------------------------------------

// CreateRecord persists any model/DTO record through the shared database.
func CreateRecord(value interface{}) error {
	raw := models.EnsureDB()
	if raw == nil {
		return errDBNotReady
	}
	return raw.Create(value).Error
}

// UpdateRecord saves the full record by primary key.
func UpdateRecord(value interface{}) error {
	raw := models.EnsureDB()
	if raw == nil {
		return errDBNotReady
	}
	return raw.Save(value).Error
}

// DeleteRecord removes the record by primary key.
func DeleteRecord(value interface{}) error {
	raw := models.EnsureDB()
	if raw == nil {
		return errDBNotReady
	}
	return raw.Delete(value).Error
}

// ExecuteSQL runs a non-query SQL statement.
func ExecuteSQL(stmt string) error {
	raw := models.EnsureDB()
	if raw == nil {
		return errDBNotReady
	}
	return raw.Exec(stmt).Error
}

// TableNames lists every table in the current database.
func TableNames() ([]string, error) {
	raw := models.EnsureDB()
	if raw == nil {
		return nil, errDBNotReady
	}
	names, err := raw.Migrator().GetTables()
	if err != nil {
		return nil, err
	}
	return names, nil
}

// HasTable reports whether the current database contains the table.
func HasTable(name string) bool {
	raw := models.EnsureDB()
	if raw == nil {
		return false
	}
	return raw.Migrator().HasTable(name)
}

// CurrentDBPath returns the SQLite file path backing the open connection.
func CurrentDBPath() string {
	raw := models.EnsureDB()
	if raw == nil {
		return models.DefaultDBPath()
	}
	if sqlDB, err := raw.DB(); err == nil && sqlDB != nil {
		var seq int
		var name, file string
		if err := sqlDB.QueryRow("PRAGMA database_list").Scan(&seq, &name, &file); err == nil && file != "" {
			return file
		}
	}
	return models.DefaultDBPath()
}
