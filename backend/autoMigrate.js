// Auto-runs on server startup to ensure schema is ready
const pool = require('./config/db');

async function autoMigrate() {
  let conn;
  try {
    conn = await pool.getConnection();

    // 0a. Fix Visitor_ID AUTO_INCREMENT
    const [visitorPK] = await conn.query(`
      SELECT EXTRA FROM INFORMATION_SCHEMA.COLUMNS
      WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'Visitor' AND COLUMN_NAME = 'Visitor_ID'
    `);
    if (visitorPK.length > 0 && !visitorPK[0].EXTRA.includes('auto_increment')) {
      await conn.query('SET FOREIGN_KEY_CHECKS = 0');
      await conn.query('ALTER TABLE Visitor MODIFY COLUMN Visitor_ID INT NOT NULL AUTO_INCREMENT');
      await conn.query('SET FOREIGN_KEY_CHECKS = 1');
      console.log('✅ Auto-migration: Visitor_ID is now AUTO_INCREMENT');
    }

    // 0b. Fix Log_ID AUTO_INCREMENT in Visit_Log
    const [logPK] = await conn.query(`
      SELECT EXTRA FROM INFORMATION_SCHEMA.COLUMNS
      WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'Visit_Log' AND COLUMN_NAME = 'Log_ID'
    `);
    if (logPK.length > 0 && !logPK[0].EXTRA.includes('auto_increment')) {
      await conn.query('SET FOREIGN_KEY_CHECKS = 0');
      await conn.query('ALTER TABLE Visit_Log MODIFY COLUMN Log_ID INT NOT NULL AUTO_INCREMENT');
      await conn.query('SET FOREIGN_KEY_CHECKS = 1');
      console.log('✅ Auto-migration: Log_ID is now AUTO_INCREMENT');
    }

    // 0c. Fix Resident_ID AUTO_INCREMENT
    const [resPK] = await conn.query(`
      SELECT EXTRA FROM INFORMATION_SCHEMA.COLUMNS
      WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'Resident' AND COLUMN_NAME = 'Resident_ID'
    `);
    if (resPK.length > 0 && !resPK[0].EXTRA.includes('auto_increment')) {
      await conn.query('SET FOREIGN_KEY_CHECKS = 0');
      await conn.query('ALTER TABLE Resident MODIFY COLUMN Resident_ID INT NOT NULL AUTO_INCREMENT');
      await conn.query('SET FOREIGN_KEY_CHECKS = 1');
      console.log('✅ Auto-migration: Resident_ID is now AUTO_INCREMENT');
    }

    // 0d. Fix Guard_ID AUTO_INCREMENT in Security_Guard
    const [grdPK] = await conn.query(`
      SELECT EXTRA FROM INFORMATION_SCHEMA.COLUMNS
      WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'Security_Guard' AND COLUMN_NAME = 'Guard_ID'
    `);
    if (grdPK.length > 0 && !grdPK[0].EXTRA.includes('auto_increment')) {
      await conn.query('SET FOREIGN_KEY_CHECKS = 0');
      await conn.query('ALTER TABLE Security_Guard MODIFY COLUMN Guard_ID INT NOT NULL AUTO_INCREMENT');
      await conn.query('SET FOREIGN_KEY_CHECKS = 1');
      console.log('✅ Auto-migration: Guard_ID is now AUTO_INCREMENT');
    }

    // 1. Fix Status column — convert ENUM to VARCHAR so 'PENDING','IN','OUT','REJECTED' all work
    const [statusCol] = await conn.query(`
      SELECT DATA_TYPE, COLUMN_TYPE FROM INFORMATION_SCHEMA.COLUMNS
      WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'Visit_Log' AND COLUMN_NAME = 'Status'
    `);
    if (statusCol.length > 0) {
      const colType = statusCol[0].COLUMN_TYPE.toLowerCase();
      // If it's an ENUM or doesn't include PENDING, convert to VARCHAR
      if (colType.includes('enum') || !colType.includes('varchar')) {
        await conn.query(
          "ALTER TABLE Visit_Log MODIFY COLUMN Status VARCHAR(20) NOT NULL DEFAULT 'PENDING'"
        );
        console.log('✅ Auto-migration: Status column converted to VARCHAR(20)');
      }
    }

    // 2. Make Guard_ID nullable (critical for self-submitted visitor requests)
    const [guardNullable] = await conn.query(`
      SELECT IS_NULLABLE FROM INFORMATION_SCHEMA.COLUMNS
      WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'Visit_Log' AND COLUMN_NAME = 'Guard_ID'
    `);
    if (guardNullable.length > 0 && guardNullable[0].IS_NULLABLE === 'NO') {
      await conn.query('ALTER TABLE Visit_Log MODIFY COLUMN Guard_ID INT NULL');
      console.log('✅ Auto-migration: Guard_ID is now nullable');
    }

    // 3. Add password to Resident if missing
    const [resPwd] = await conn.query(`
      SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS
      WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'Resident' AND COLUMN_NAME = 'password'
    `);
    if (resPwd.length === 0) {
      await conn.query('ALTER TABLE Resident ADD COLUMN password VARCHAR(255) NULL');
      await conn.query("ALTER TABLE Resident ADD COLUMN role VARCHAR(20) DEFAULT 'resident'");
      console.log('✅ Auto-migration: Added password + role to Resident');
    }

    // 4. Add password to Security_Guard if missing
    const [grdPwd] = await conn.query(`
      SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS
      WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'Security_Guard' AND COLUMN_NAME = 'password'
    `);
    if (grdPwd.length === 0) {
      await conn.query('ALTER TABLE Security_Guard ADD COLUMN password VARCHAR(255) NULL');
      console.log('✅ Auto-migration: Added password to Security_Guard');
    }

    // 5. Normalize old Status values (after converting column type)
    await conn.query("UPDATE Visit_Log SET Status = 'IN'      WHERE Status = 'Inside'");
    await conn.query("UPDATE Visit_Log SET Status = 'OUT'     WHERE Status = 'Exited'");
    await conn.query("UPDATE Visit_Log SET Status = 'PENDING' WHERE Status IS NULL OR Status = ''");

    console.log('✅ Auto-migration complete — server ready\n');
  } catch (err) {
    console.error('⚠️  Auto-migration error:', err.message);
  } finally {
    if (conn) conn.release();
  }
}

module.exports = autoMigrate;
